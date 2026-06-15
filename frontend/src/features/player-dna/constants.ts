import {
  Brain,
  Crosshair,
  Dices,
  Flame,
  HandHelping,
  Hourglass,
  Sparkles,
  Swords,
  Target,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { TraitId } from "./types";

export interface TraitMeta {
  id: TraitId;
  label: string;
  short: string;
  icon: LucideIcon;
  color: string; // css var / oklch for radar + text
  accent: string; // tailwind text color
  description: string;
}

export const TRAITS: TraitMeta[] = [
  { id: "aggression", label: "Agresiflik", short: "AGR", icon: Flame, color: "oklch(0.64 0.21 25)", accent: "text-rose-400", description: "Düşmana baskı kurma ve ilk teması başlatma eğilimi" },
  { id: "teamplay", label: "Takım Oyunu", short: "TAK", icon: Users, color: "oklch(0.72 0.17 152)", accent: "text-emerald-400", description: "Trade, asist ve takımla koordinasyon" },
  { id: "sniper", label: "Sniper Eğilimi", short: "SNP", icon: Crosshair, color: "oklch(0.66 0.15 230)", accent: "text-sky-400", description: "AWP ve uzun menzil tercihi" },
  { id: "support", label: "Support Eğilimi", short: "SUP", icon: HandHelping, color: "oklch(0.72 0.16 195)", accent: "text-cyan-400", description: "Takımı besleme, flash ve yer açma" },
  { id: "clutch", label: "Clutch Yeteneği", short: "CLT", icon: Sparkles, color: "oklch(0.8 0.16 85)", accent: "text-amber-400", description: "Sayısal dezavantajda round kazanma" },
  { id: "entry", label: "Entry Başarısı", short: "ENT", icon: Swords, color: "oklch(0.7 0.2 350)", accent: "text-fuchsia-400", description: "İlk giriş düellolarını kazanma" },
  { id: "patience", label: "Sabır", short: "SBR", icon: Hourglass, color: "oklch(0.7 0.13 260)", accent: "text-indigo-400", description: "Zamanlama ve pozisyon koruma" },
  { id: "risk", label: "Risk Alma", short: "RSK", icon: Dices, color: "oklch(0.7 0.18 35)", accent: "text-orange-400", description: "Agresif peek ve yüksek riskli oyunlar" },
  { id: "utility", label: "Utility Kullanımı", short: "UTL", icon: Target, color: "oklch(0.72 0.17 152)", accent: "text-lime-400", description: "Granat ve flash verimliliği" },
  { id: "gameiq", label: "Oyun Zekâsı", short: "IQ", icon: Brain, color: "oklch(0.7 0.18 300)", accent: "text-violet-400", description: "Karar verme, ekonomi ve okuma" },
];

export const TRAIT_ORDER: TraitId[] = TRAITS.map((t) => t.id);
export const getTrait = (id: TraitId): TraitMeta =>
  TRAITS.find((t) => t.id === id) ?? TRAITS[0];

export const ratingLabel = (score: number): string => {
  if (score >= 90) return "Efsanevi";
  if (score >= 80) return "Olağanüstü";
  if (score >= 70) return "Çok İyi";
  if (score >= 60) return "İyi";
  if (score >= 45) return "Ortalama";
  return "Gelişmekte";
};
