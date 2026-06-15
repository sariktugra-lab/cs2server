export type TraitId =
  | "aggression"
  | "teamplay"
  | "sniper"
  | "support"
  | "clutch"
  | "entry"
  | "patience"
  | "risk"
  | "utility"
  | "gameiq";

export type TraitScores = Record<TraitId, number>; // each 0..100

/** Raw stats fed into the DNA engine (per-match averages / ratios). */
export interface PlayerStatsInput {
  kd: number;
  adr: number; // average damage per round
  kast: number; // % rounds with kill/assist/survive/trade
  hsPct: number;
  openingAttempts: number; // opening duels per round (0..1)
  openingSuccess: number; // % of opening duels won
  awpRatio: number; // awp kills / total kills (0..1)
  clutchAttempts: number; // clutch situations per match
  clutchWon: number; // % clutch won
  utilityDamagePerRound: number;
  flashAssistsPerRound: number;
  assistsPerRound: number;
  tradePct: number; // % deaths that were traded
  survivalRate: number; // % rounds survived
  winRate: number;
}

export interface Archetype {
  id: string;
  name: string;
  tagline: string;
  /** Reference trait vector for nearest-archetype matching. */
  vector: TraitScores;
}

export interface SimilarPlayer {
  id: string;
  name: string;
  avatarColor: string;
  pro: boolean;
  vector: TraitScores;
  match?: number; // computed similarity %
}

export interface DnaResult {
  traits: TraitScores;
  lastWeek: TraitScores;
  overall: number;
  archetype: Archetype;
  description: string[];
  similar: SimilarPlayer[];
}
