import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Coin, Transaction, TransactionType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

/** Reference type recorded on transactions originating from the Discord bot. */
export const DISCORD_TOPUP_REF = 'discord_topup';

interface ApplyDeltaParams {
  userId: string;
  /** Signed change: positive credits, negative debits. */
  delta: bigint;
  type: TransactionType;
  description?: string;
  referenceType?: string;
  referenceId?: string;
  /** Allow the balance to go below zero (default false). */
  allowNegative?: boolean;
}

/**
 * WalletService — the single owner of coin balance mutations. Every change is
 * applied atomically together with a Transaction ledger row, so the balance and
 * its history can never drift apart. Concurrency-safe via Prisma's atomic
 * `increment` (a single SQL `balance = balance + delta`).
 */
@Injectable()
export class WalletService {
  constructor(private readonly prisma: PrismaService) {}

  /** Returns the user's wallet, creating an empty one on first access. */
  async getOrCreateWallet(userId: string): Promise<Coin> {
    return this.prisma.coin.upsert({
      where: { userId },
      update: {},
      create: { userId },
    });
  }

  async getTransactions(
    userId: string,
    opts: { type?: TransactionType; limit: number; offset: number },
  ): Promise<{ items: Transaction[]; total: number }> {
    const where = { userId, ...(opts.type ? { type: opts.type } : {}) };
    const [items, total] = await this.prisma.$transaction([
      this.prisma.transaction.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        take: opts.limit,
        skip: opts.offset,
      }),
      this.prisma.transaction.count({ where }),
    ]);
    return { items, total };
  }

  /** Resolves the platform user linked to a Discord account, or throws. */
  async resolveUserIdByDiscordId(discordId: string): Promise<string> {
    const account = await this.prisma.discordAccount.findUnique({
      where: { discordId },
      select: { userId: true },
    });
    if (!account) {
      throw new NotFoundException('Bu Discord hesabına bağlı kullanıcı bulunamadı');
    }
    return account.userId;
  }

  /** Credit a positive amount of coins to a user. */
  credit(
    userId: string,
    amount: bigint,
    opts: { type?: TransactionType; description?: string; referenceType?: string; referenceId?: string } = {},
  ): Promise<Transaction> {
    if (amount <= 0n) throw new BadRequestException('Tutar pozitif olmalı');
    return this.applyDelta({
      userId,
      delta: amount,
      type: opts.type ?? TransactionType.CREDIT,
      description: opts.description,
      referenceType: opts.referenceType,
      referenceId: opts.referenceId,
    });
  }

  /** Admin manual adjustment: signed amount, recorded as ADMIN_ADJUST. */
  adjust(userId: string, amount: bigint, description?: string): Promise<Transaction> {
    if (amount === 0n) throw new BadRequestException('Tutar sıfır olamaz');
    return this.applyDelta({
      userId,
      delta: amount,
      type: TransactionType.ADMIN_ADJUST,
      description,
    });
  }

  /**
   * Core ledger mutation. Runs inside an interactive transaction so the balance
   * update and the Transaction row commit together. Idempotent when a
   * referenceType + referenceId pair is supplied: a matching prior transaction
   * is returned instead of crediting again.
   */
  private async applyDelta(params: ApplyDeltaParams): Promise<Transaction> {
    const { userId, delta, referenceType, referenceId } = params;

    return this.prisma.$transaction(async (tx) => {
      if (referenceType && referenceId) {
        const existing = await tx.transaction.findFirst({
          where: { referenceType, referenceId },
        });
        if (existing) return existing;
      }

      // Ensure the wallet exists before the atomic increment.
      await tx.coin.upsert({ where: { userId }, update: {}, create: { userId } });

      const wallet = await tx.coin.update({
        where: { userId },
        data: {
          balance: { increment: delta },
          ...(delta > 0n ? { lifetimeEarned: { increment: delta } } : {}),
          ...(delta < 0n ? { lifetimeSpent: { increment: -delta } } : {}),
        },
      });

      const balanceAfter = wallet.balance;
      const balanceBefore = balanceAfter - delta;

      if (balanceAfter < 0n && !params.allowNegative) {
        // Throwing rolls back the increment above.
        throw new BadRequestException('Yetersiz bakiye');
      }

      return tx.transaction.create({
        data: {
          walletId: wallet.id,
          userId,
          type: params.type,
          status: 'COMPLETED',
          amount: delta,
          balanceBefore,
          balanceAfter,
          referenceType,
          referenceId,
          description: params.description,
        },
      });
    });
  }
}
