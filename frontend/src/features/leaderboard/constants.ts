import {
  Clock,
  Coins,
  Crosshair,
  Shield,
  Skull,
  Star,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { CategoryId, TimePeriod } from "./types";

export interface CategoryDef {
  id: CategoryId;
  label: string;
  short: string;
  icon: LucideIcon;
  accent: string; // tailwind text color
  unit?: string;
  /** Metric key on PlayerStatRow (ignored for clan). */
  metric: string;
  format: (value: number) => string;
  isClan?: boolean;
}

const intFmt = (v: number) => Math.round(v).toLocaleString("tr-TR");

export const CATEGORIES: CategoryDef[] = [
  { id: "kills", label: "Top Kill", short: "Kill", icon: Skull, accent: "text-rose-400", metric: "kills", format: intFmt },
  { id: "headshots", label: "Top Headshot", short: "HS", icon: Target, accent: "text-emerald-400", metric: "headshots", format: intFmt },
  { id: "playtime", label: "Top Playtime", short: "Süre", icon: Clock, accent: "text-sky-400", metric: "playtimeHours", format: (v) => `${intFmt(v)} sa` },
  { id: "mvp", label: "Top MVP", short: "MVP", icon: Star, accent: "text-amber-400", metric: "mvp", format: intFmt },
  { id: "rank", label: "Top Rank", short: "Rank", icon: TrendingUp, accent: "text-primary", metric: "rankPoints", format: (v) => `${intFmt(v)} RP` },
  { id: "xp", label: "Top XP", short: "XP", icon: Zap, accent: "text-violet-400", metric: "xp", format: intFmt },
  { id: "coin", label: "Top Coin", short: "Coin", icon: Coins, accent: "text-yellow-400", metric: "coins", format: (v) => `₺${intFmt(v)}` },
  { id: "clan", label: "Top Clan", short: "Klan", icon: Shield, accent: "text-chart-2", metric: "score", format: intFmt, isClan: true },
];

export const getCategory = (id: CategoryId): CategoryDef =>
  CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];

export interface PeriodDef {
  id: TimePeriod;
  label: string;
  /** Multiplier applied to all-time metrics to derive period values. */
  factor: number;
}

export const PERIODS: PeriodDef[] = [
  { id: "daily", label: "Günlük", factor: 0.004 },
  { id: "weekly", label: "Haftalık", factor: 0.02 },
  { id: "monthly", label: "Aylık", factor: 0.08 },
  { id: "seasonal", label: "Sezonluk", factor: 0.35 },
  { id: "alltime", label: "Tüm Zamanlar", factor: 1 },
];

export const getPeriod = (id: TimePeriod): PeriodDef =>
  PERIODS.find((p) => p.id === id) ?? PERIODS[4];

export const REGIONS = ["all", "EU-West", "EU-East", "TR", "NA", "ASIA", "MENA"] as const;

export const REGION_LABELS: Record<string, string> = {
  all: "Tüm Bölgeler",
  "EU-West": "Avrupa (Batı)",
  "EU-East": "Avrupa (Doğu)",
  TR: "Türkiye",
  NA: "Kuzey Amerika",
  ASIA: "Asya",
  MENA: "MENA",
};

export const PAGE_SIZE = 10;

/** Crosshair icon also used for the comparison "VS" affordance. */
export { Crosshair };

/** Radar axes for player comparison (each normalised to 0..100). */
export const COMPARE_AXES: {
  key: keyof import("./types").PlayerStatRow;
  label: string;
  max: number;
}[] = [
  { key: "kd", label: "K/D", max: 2.5 },
  { key: "hsPct", label: "HS%", max: 80 },
  { key: "winRate", label: "Galibiyet", max: 100 },
  { key: "level", label: "Seviye", max: 100 },
  { key: "mvp", label: "MVP", max: 1200 },
  { key: "rankPoints", label: "Rank", max: 3500 },
];
