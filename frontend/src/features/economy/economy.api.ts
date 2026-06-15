import { http } from "@/lib/api/axios";
import type { Transaction, TransactionType, Wallet } from "./types";

/**
 * Data-access layer for the Economy feature. Only this module knows the wallet
 * endpoints and how the backend's wire shape (BigInt-as-string) maps onto the
 * UI types. Components/hooks depend on these functions, not on HTTP.
 */

/** Coin wallet as serialized by the backend (int64 fields are strings). */
export interface ApiWallet {
  id: string;
  userId: string;
  balance: string;
  lockedBalance: string;
  lifetimeEarned: string;
  lifetimeSpent: string;
  createdAt: string;
  updatedAt: string;
}

export type ApiTransactionType =
  | "CREDIT"
  | "DEBIT"
  | "PURCHASE"
  | "REWARD"
  | "REFUND"
  | "TRANSFER_IN"
  | "TRANSFER_OUT"
  | "MARKET_SALE"
  | "MARKET_BUY"
  | "ADMIN_ADJUST";

export interface ApiTransaction {
  id: string;
  type: ApiTransactionType;
  status: string;
  amount: string;
  balanceBefore: string;
  balanceAfter: string;
  referenceType?: string | null;
  referenceId?: string | null;
  description?: string | null;
  createdAt: string;
}

export interface ApiTransactionsPage {
  items: ApiTransaction[];
  total: number;
}

export const economyApi = {
  wallet: () => http.get<ApiWallet>("/economy/wallet"),
  transactions: (params?: {
    limit?: number;
    offset?: number;
    type?: ApiTransactionType;
  }) => http.get<ApiTransactionsPage>("/economy/transactions", params),
};

// --- Mappers: backend wire shape → UI types ---------------------------------

export function mapWallet(w: ApiWallet): Wallet {
  return {
    balance: Number(w.balance),
    locked: Number(w.lockedBalance),
    lifetimeEarned: Number(w.lifetimeEarned),
    lifetimeSpent: Number(w.lifetimeSpent),
  };
}

/** Maps backend transaction types onto the UI's narrower set (TX_META keys). */
const TYPE_MAP: Record<ApiTransactionType, TransactionType> = {
  CREDIT: "reward",
  DEBIT: "purchase",
  PURCHASE: "purchase",
  REWARD: "reward",
  REFUND: "refund",
  TRANSFER_IN: "transfer_in",
  TRANSFER_OUT: "transfer_out",
  MARKET_SALE: "transfer_in",
  MARKET_BUY: "purchase",
  ADMIN_ADJUST: "admin_grant", // refined by sign below
};

export function mapTransaction(t: ApiTransaction): Transaction {
  const amount = Number(t.amount);
  let type = TYPE_MAP[t.type] ?? "reward";
  if (t.type === "ADMIN_ADJUST") type = amount >= 0 ? "admin_grant" : "admin_revoke";
  return {
    id: t.id,
    type,
    amount,
    balanceAfter: Number(t.balanceAfter),
    description: t.description ?? "",
    createdAt: new Date(t.createdAt).getTime(),
    refId: t.referenceId ?? undefined,
  };
}
