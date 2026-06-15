import {
  Award,
  Banknote,
  Bomb,
  Box,
  CalendarDays,
  CalendarRange,
  Coins,
  Crosshair,
  Crown,
  Flame,
  Gem,
  Gift,
  Globe,
  Medal,
  Shield,
  Skull,
  Sparkles,
  Star,
  Sword,
  Swords,
  Target,
  Ticket,
  Timer,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type {
  AchievementCategory,
  AchievementTier,
  MissionType,
  RewardType,
} from "./types";

export const XP_PER_LEVEL = 1000;
export const MAX_LEVEL = 100;
export const PREMIUM_PRICE = 12_000; // coins
export const SEASON_NAME = "Sezon 1: Ignition";
/** Fixed season end so the countdown is deterministic on first paint. */
export const SEASON_END = Date.UTC(2026, 8, 30, 21, 0, 0); // 30 Eylül 2026

export interface TierMeta {
  label: string;
  text: string;
  ring: string;
  bg: string;
  gradient: string;
}

export const TIER_META: Record<AchievementTier, TierMeta> = {
  bronze: { label: "Bronz", text: "text-orange-300", ring: "ring-orange-400/40", bg: "bg-orange-500/10", gradient: "from-orange-400 to-amber-700" },
  silver: { label: "Gümüş", text: "text-slate-200", ring: "ring-slate-300/40", bg: "bg-slate-400/10", gradient: "from-slate-200 to-slate-500" },
  gold: { label: "Altın", text: "text-amber-300", ring: "ring-amber-400/50", bg: "bg-amber-500/10", gradient: "from-amber-300 to-yellow-600" },
  diamond: { label: "Elmas", text: "text-cyan-300", ring: "ring-cyan-300/50", bg: "bg-cyan-500/10", gradient: "from-cyan-300 to-sky-500" },
};

export const TIER_ORDER: AchievementTier[] = ["bronze", "silver", "gold", "diamond"];

export interface MissionTypeMeta {
  id: MissionType;
  label: string;
  icon: LucideIcon;
  accent: string;
  description: string;
}

export const MISSION_TYPES: MissionTypeMeta[] = [
  { id: "daily", label: "Günlük", icon: CalendarDays, accent: "text-sky-400", description: "Her gün yenilenir" },
  { id: "weekly", label: "Haftalık", icon: CalendarRange, accent: "text-violet-400", description: "Her hafta yenilenir" },
  { id: "monthly", label: "Aylık", icon: CalendarDays, accent: "text-emerald-400", description: "Ay boyunca geçerli" },
  { id: "community", label: "Topluluk", icon: Globe, accent: "text-amber-400", description: "Tüm oyuncular birlikte" },
  { id: "clan", label: "Klan", icon: Users, accent: "text-rose-400", description: "Klanınla tamamla" },
  { id: "special", label: "Özel", icon: Sparkles, accent: "text-fuchsia-400", description: "Sınırlı süreli etkinlik" },
];

export const getMissionMeta = (t: MissionType) =>
  MISSION_TYPES.find((m) => m.id === t) ?? MISSION_TYPES[0];

export interface RewardMeta {
  icon: LucideIcon;
  label: string;
}

export const REWARD_META: Record<RewardType, RewardMeta> = {
  coin: { icon: Coins, label: "Coin" },
  xp: { icon: Zap, label: "XP" },
  item: { icon: Gem, label: "Eşya" },
  case: { icon: Box, label: "Kasa" },
  badge: { icon: Medal, label: "Rozet" },
  frame: { icon: Shield, label: "Çerçeve" },
};

export const CATEGORY_LABELS: Record<AchievementCategory, string> = {
  combat: "Savaş",
  objective: "Objektif",
  progression: "İlerleme",
  social: "Sosyal",
  economy: "Ekonomi",
  collection: "Koleksiyon",
  special: "Özel",
};

/** Icon registry referenced by achievement `icon` keys (keeps data serialisable-ish). */
export const ICON_MAP: Record<string, LucideIcon> = {
  skull: Skull,
  crosshair: Crosshair,
  target: Target,
  sword: Sword,
  swords: Swords,
  bomb: Bomb,
  flame: Flame,
  shield: Shield,
  crown: Crown,
  star: Star,
  trophy: Trophy,
  medal: Medal,
  award: Award,
  zap: Zap,
  timer: Timer,
  users: Users,
  coins: Coins,
  banknote: Banknote,
  gem: Gem,
  box: Box,
  gift: Gift,
  ticket: Ticket,
  sparkles: Sparkles,
  globe: Globe,
};

export const getIcon = (key: string): LucideIcon => ICON_MAP[key] ?? Trophy;

export interface LevelInfo {
  level: number;
  into: number; // xp into current level
  per: number; // xp per level
  isMax: boolean;
}

export function levelInfo(totalXp: number): LevelInfo {
  const raw = Math.floor(totalXp / XP_PER_LEVEL) + 1;
  const level = Math.min(MAX_LEVEL, raw);
  const isMax = level >= MAX_LEVEL;
  return {
    level,
    into: isMax ? XP_PER_LEVEL : totalXp % XP_PER_LEVEL,
    per: XP_PER_LEVEL,
    isMax,
  };
}
