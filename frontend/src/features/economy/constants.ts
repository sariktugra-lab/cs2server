import {
  ArrowDownLeft,
  ArrowUpRight,
  Crown,
  Footprints,
  Frame,
  Gem,
  Gift,
  Image as ImageIcon,
  KeyRound,
  MessageSquare,
  Music,
  Package,
  Palette,
  RotateCcw,
  ShieldMinus,
  ShieldPlus,
  Sparkles,
  Star,
  Type,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type {
  ItemCategory,
  Rarity,
  TransactionType,
} from "./types";

export interface CategoryMeta {
  id: ItemCategory;
  label: string;
  icon: LucideIcon;
  accent: string;
}

export const CATEGORY_META: Record<ItemCategory, CategoryMeta> = {
  vip: { id: "vip", label: "VIP", icon: Crown, accent: "text-amber-400" },
  premium: { id: "premium", label: "Premium", icon: Star, accent: "text-violet-400" },
  nickname_color: { id: "nickname_color", label: "Nick Rengi", icon: Type, accent: "text-rose-400" },
  chat_color: { id: "chat_color", label: "Chat Rengi", icon: MessageSquare, accent: "text-sky-400" },
  avatar_frame: { id: "avatar_frame", label: "Avatar Çerçeve", icon: Frame, accent: "text-emerald-400" },
  profile_banner: { id: "profile_banner", label: "Profil Banner", icon: ImageIcon, accent: "text-cyan-400" },
  trail: { id: "trail", label: "İz (Trail)", icon: Footprints, accent: "text-lime-400" },
  effect: { id: "effect", label: "Efekt", icon: Sparkles, accent: "text-fuchsia-400" },
  music_kit: { id: "music_kit", label: "Müzik Kiti", icon: Music, accent: "text-indigo-400" },
  loot_box: { id: "loot_box", label: "Loot Box", icon: Package, accent: "text-orange-400" },
  case_key: { id: "case_key", label: "Kasa Anahtarı", icon: KeyRound, accent: "text-yellow-400" },
};

/** Ordered category list used by the store filter bar. */
export const CATEGORY_ORDER: ItemCategory[] = [
  "vip",
  "premium",
  "nickname_color",
  "chat_color",
  "avatar_frame",
  "profile_banner",
  "trail",
  "effect",
  "music_kit",
  "loot_box",
  "case_key",
];

export interface RarityMeta {
  label: string;
  text: string;
  ring: string;
  glow: string;
  weight: number; // loot drop weight
}

export const RARITY_META: Record<Rarity, RarityMeta> = {
  common: { label: "Yaygın", text: "text-slate-300", ring: "ring-slate-400/40", glow: "", weight: 60 },
  uncommon: { label: "Sıradışı", text: "text-sky-400", ring: "ring-sky-500/40", glow: "", weight: 25 },
  rare: { label: "Nadir", text: "text-violet-400", ring: "ring-violet-500/45", glow: "shadow-[0_0_24px_-6px_oklch(0.7_0.18_300)]", weight: 10 },
  epic: { label: "Epik", text: "text-fuchsia-400", ring: "ring-fuchsia-500/50", glow: "shadow-[0_0_26px_-6px_oklch(0.7_0.2_330)]", weight: 4 },
  legendary: { label: "Efsanevi", text: "text-amber-400", ring: "ring-amber-400/60", glow: "shadow-[0_0_30px_-4px_oklch(0.8_0.16_85)]", weight: 1 },
};

export interface TxMeta {
  label: string;
  icon: LucideIcon;
  tone: string;
}

export const TX_META: Record<TransactionType, TxMeta> = {
  purchase: { label: "Satın Alma", icon: Package, tone: "text-rose-400" },
  reward: { label: "Ödül", icon: Gift, tone: "text-emerald-400" },
  transfer_in: { label: "Gelen Transfer", icon: ArrowDownLeft, tone: "text-emerald-400" },
  transfer_out: { label: "Giden Transfer", icon: ArrowUpRight, tone: "text-rose-400" },
  refund: { label: "İade", icon: RotateCcw, tone: "text-sky-400" },
  admin_grant: { label: "Admin Yükleme", icon: ShieldPlus, tone: "text-emerald-400" },
  admin_revoke: { label: "Admin Kesinti", icon: ShieldMinus, tone: "text-rose-400" },
};

export const DAILY_REWARD = 750;
export const REWARD_COOLDOWN_MS = 24 * 60 * 60 * 1000;
export const TRANSFER_FEE_PCT = 2; // % fee on transfers
export const REFUND_FEE_PCT = 10; // % withheld on refunds
export const STORE_PAGE_ICONS = { Coin: Gem, Palette }; // misc re-exports

export { Gem, Palette };
