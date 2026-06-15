import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiSecurity,
  ApiTags,
} from '@nestjs/swagger';
import { TransactionType } from '@prisma/client';
import { Public } from '../auth/decorators/public.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { RequirePermissions } from '../auth/decorators/permissions.decorator';
import { BotKeyGuard } from './guards/bot-key.guard';
import { DISCORD_TOPUP_REF, WalletService } from './wallet.service';
import {
  AdjustWalletDto,
  CreditWalletDto,
  QueryTransactionsDto,
  TopUpDto,
} from './dto/economy.dto';

@ApiTags('economy')
@ApiBearerAuth()
@Controller('economy')
export class EconomyController {
  constructor(private readonly wallet: WalletService) {}

  // --- Authenticated user --------------------------------------------------

  @Get('wallet')
  @ApiOperation({ summary: 'Mevcut kullanıcının cüzdanı' })
  getMyWallet(@CurrentUser('id') userId: string) {
    return this.wallet.getOrCreateWallet(userId);
  }

  @Get('transactions')
  @ApiOperation({ summary: 'Mevcut kullanıcının işlem geçmişi' })
  getMyTransactions(
    @CurrentUser('id') userId: string,
    @Query() query: QueryTransactionsDto,
  ) {
    return this.wallet.getTransactions(userId, query);
  }

  // --- Admin panel (economy.manage) ----------------------------------------

  @Get('admin/wallet/:userId')
  @RequirePermissions('economy.manage')
  @ApiOperation({ summary: 'Bir kullanıcının cüzdanı (admin)' })
  getUserWallet(@Param('userId', ParseUUIDPipe) userId: string) {
    return this.wallet.getOrCreateWallet(userId);
  }

  @Post('admin/credit')
  @RequirePermissions('economy.manage')
  @ApiOperation({ summary: 'Kullanıcıya bakiye ekle (admin)' })
  creditUser(@CurrentUser('id') adminId: string, @Body() dto: CreditWalletDto) {
    return this.wallet.credit(dto.userId, BigInt(dto.amount), {
      description: dto.description ?? `Admin kredisi (${adminId})`,
      referenceType: dto.referenceId ? 'admin_credit' : undefined,
      referenceId: dto.referenceId,
    });
  }

  @Post('admin/adjust')
  @RequirePermissions('economy.manage')
  @ApiOperation({ summary: 'Bakiye düzelt (+/-, admin)' })
  adjustUser(@CurrentUser('id') adminId: string, @Body() dto: AdjustWalletDto) {
    return this.wallet.adjust(
      dto.userId,
      BigInt(dto.amount),
      dto.description ?? `Admin düzeltmesi (${adminId})`,
    );
  }

  // --- Discord bot (x-bot-key) ---------------------------------------------

  @Get('balance/:discordId')
  @Public()
  @UseGuards(BotKeyGuard)
  @ApiSecurity('bot-key')
  @ApiOperation({ summary: 'Discord id ile bakiye sorgula (bot)' })
  async getBalanceByDiscord(@Param('discordId') discordId: string) {
    const userId = await this.wallet.resolveUserIdByDiscordId(discordId);
    return this.wallet.getOrCreateWallet(userId);
  }

  @Post('topup')
  @Public()
  @UseGuards(BotKeyGuard)
  @ApiSecurity('bot-key')
  @ApiOperation({
    summary: 'Discord botu üzerinden bakiye yükle (x-bot-key ile korunur)',
  })
  async topUp(@Body() dto: TopUpDto) {
    const userId = await this.wallet.resolveUserIdByDiscordId(dto.discordId);
    return this.wallet.credit(userId, BigInt(dto.amount), {
      type: TransactionType.CREDIT,
      description: dto.description ?? 'Discord bakiye yüklemesi',
      referenceType: DISCORD_TOPUP_REF,
      referenceId: dto.referenceId,
    });
  }
}
