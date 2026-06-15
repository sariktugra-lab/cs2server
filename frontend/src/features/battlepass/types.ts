export type RewardType = "coin" | "xp" | "item" | "case" | "badge" | "frame";

export type Track = "free" | "premium";

export interface Reward {
  type: RewardType;
  amount?: number;
  label: string;
  rarity: "common" | "rare" | "epic" | "legendary";
  preview: string; // gradient classes
}

export interface BattlePassLevel {
  level: number;
  xpRequired: number; // cumulative XP to reach this level
  free?: Reward;
  premium: Reward;
  isMilestone: boolean;
}

export type MissionType =
  | "daily"
  | "weekly"
  | "monthly"
  | "community"
  | "clan"
  | "special";

export interface Mission {
  id: string;
  type: MissionType;
  title: string;
  description: string;
  metric: string;
  target: number;
  progress: number;
  xp: number;
  coins: number;
  claimed: boolean;
  /** Community/clan missions track a shared/global progress bar. */
  shared?: { current: number; goal: number };
  expiresInH?: number;
}

export type AchievementTier = "bronze" | "silver" | "gold" | "diamond";

export type AchievementCategory =
  | "combat"
  | "objective"
  | "progression"
  | "social"
  | "economy"
  | "collection"
  | "special";

export interface Achievement {
  id: string;
  name: string;
  description: string;
  category: AchievementCategory;
  tier: AchievementTier;
  points: number;
  rewardXp: number;
  icon: string; // lucide key resolved via ICestimate map
  unlocked: boolean;
  claimed: boolean;
  unlockedAt: number | null;
  progress: { current: number; target: number };
  hidden: boolean; // masked until unlocked
  secret: boolean; // masked + special styling
  rarityPct: number;
}

export interface ActionResult {
  ok: boolean;
  message: string;
}
