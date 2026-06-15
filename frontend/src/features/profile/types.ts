import type { LucideIcon } from "lucide-react";
import type { Rank } from "@/types";

export type SocialPlatform =
  | "steam"
  | "discord"
  | "instagram"
  | "youtube"
  | "twitch";

export type SocialLinks = Partial<Record<SocialPlatform, string>>;

export type ItemRarity =
  | "consumer"
  | "milspec"
  | "restricted"
  | "classified"
  | "covert"
  | "rare";

export interface ProfileBadge {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  tone: string; // tailwind text/ring color seed
  earnedAt: string;
}

export interface ShowcaseAchievement {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  points: number;
  rarityPct: number; // % of players who own it
  unlockedAt: string | null;
  progress?: { current: number; target: number };
}

export interface MatchSummary {
  id: string;
  map: string;
  mode: string;
  result: "win" | "loss" | "draw";
  scoreA: number;
  scoreB: number;
  kills: number;
  deaths: number;
  assists: number;
  hsPct: number;
  mvp: boolean;
  playedAt: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  weapon: string;
  rarity: ItemRarity;
  float?: number;
  price: number;
  equipped?: boolean;
  statTrak?: boolean;
}

export interface WeaponUsage {
  weapon: string;
  kills: number;
}

export interface PlayerProfile {
  id: string;
  username: string;
  displayName: string;
  title: string;
  bio: string;
  region: string;
  country: string;
  memberSince: string;
  online: boolean;

  // Identity media
  avatarUrl?: string;
  steamAvatarUrl?: string;
  bannerUrl?: string;

  socials: SocialLinks;

  // Progression
  level: number;
  xp: number;
  xpForNext: number;
  rankTier: Rank;
  rankPoints: number;
  coins: number;
  battlePass: {
    season: number;
    tier: number;
    maxTier: number;
    xp: number;
    xpForNext: number;
    premium: boolean;
  };

  // Core stats
  kd: number;
  hsPct: number;
  winRate: number;
  playtimeHours: number;
  matchesPlayed: number;
  matchesWon: number;
  bestWeapon: { name: string; kills: number };
  bestMap: { name: string; winRate: number };

  // Charts
  eloHistory: number[];
  weaponUsage: WeaponUsage[];

  // Collections
  recentMatches: MatchSummary[];
  badges: ProfileBadge[];
  achievements: ShowcaseAchievement[];
  inventory: InventoryItem[];
  favorites: { maps: string[]; weapons: string[] };
}
