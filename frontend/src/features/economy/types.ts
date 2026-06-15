export type ItemCategory =
  | "vip"
  | "premium"
  | "nickname_color"
  | "chat_color"
  | "avatar_frame"
  | "profile_banner"
  | "trail"
  | "effect"
  | "music_kit"
  | "loot_box"
  | "case_key";

export type Rarity = "common" | "uncommon" | "rare" | "epic" | "legendary";

export type PreviewType = "color" | "gradient" | "badge";

export interface StoreItem {
  id: string;
  name: string;
  description: string;
  category: ItemCategory;
  rarity: Rarity;
  price: number;
  /** color (hex/oklch) or tailwind gradient classes depending on previewType. */
  preview: string;
  previewType: PreviewType;
  /** Subscription length in days (vip/premium); undefined for one-off items. */
  durationDays?: number;
  /** Consumed on use (case key, loot box). */
  consumable?: boolean;
  /** Loot pool id for loot_box items. */
  lootPoolId?: string;
  /** Requires a Case Key item to open (loot_box). */
  requiresKey?: boolean;
  tag?: "Yeni" | "Popüler" | "İndirim" | "Sınırlı";
  discountPct?: number;
  active: boolean;
}

export interface OwnedItem {
  instanceId: string;
  itemId: string;
  acquiredAt: number;
  equipped: boolean;
  purchaseId?: string;
  /** loot boxes/keys carry a quantity instead of an equip state. */
  quantity?: number;
}

export type TransactionType =
  | "purchase"
  | "reward"
  | "transfer_in"
  | "transfer_out"
  | "refund"
  | "admin_grant"
  | "admin_revoke";

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number; // signed: + credit, - debit
  balanceAfter: number;
  description: string;
  counterparty?: string;
  createdAt: number;
  refId?: string;
}

export type PurchaseStatus = "completed" | "refunded";

export interface Purchase {
  id: string;
  itemId: string;
  itemName: string;
  category: ItemCategory;
  price: number;
  status: PurchaseStatus;
  createdAt: number;
  refundedAt?: number;
}

export type LogLevel = "info" | "success" | "warn" | "admin";
export type LogActor = "user" | "admin" | "system";

export interface LogEntry {
  id: string;
  level: LogLevel;
  actor: LogActor;
  action: string;
  detail: string;
  createdAt: number;
}

export interface Wallet {
  balance: number;
  locked: number;
  lifetimeEarned: number;
  lifetimeSpent: number;
}

export interface ActionResult {
  ok: boolean;
  message: string;
}
