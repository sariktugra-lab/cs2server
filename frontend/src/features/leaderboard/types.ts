export type TimePeriod =
  | "daily"
  | "weekly"
  | "monthly"
  | "seasonal"
  | "alltime";

export type CategoryId =
  | "kills"
  | "headshots"
  | "playtime"
  | "mvp"
  | "rank"
  | "xp"
  | "coin"
  | "clan";

/** Full player stat row — one record carries every metric a category needs. */
export interface PlayerStatRow {
  id: string;
  name: string;
  avatarColor: string;
  region: string;
  tier: string;
  level: number;
  clanTag?: string;
  // metrics
  kills: number;
  headshots: number;
  playtimeHours: number;
  mvp: number;
  rankPoints: number;
  xp: number;
  coins: number;
  // comparison-only derived stats
  kd: number;
  hsPct: number;
  winRate: number;
}

export interface ClanStatRow {
  id: string;
  name: string;
  tag: string;
  avatarColor: string;
  region: string;
  members: number;
  level: number;
  wins: number;
  score: number;
}

export type TrendDirection = "up" | "down" | "same" | "new";

/** Display-ready, ranked entry produced by the leaderboard hook. */
export interface LeaderboardEntry {
  id: string;
  rank: number;
  trend: TrendDirection;
  trendDelta: number;
  name: string;
  subtitle: string;
  avatarColor: string;
  region: string;
  value: number;
  isClan: boolean;
  meta?: { tag?: string; members?: number };
}

export interface LeaderboardFilters {
  category: CategoryId;
  period: TimePeriod;
  search: string;
  region: string; // "all" or a region code
  page: number;
}
