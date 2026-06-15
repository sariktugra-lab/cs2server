/**
 * Shared domain & transport types used across features.
 * Feature-specific types live inside each feature's `types.ts`.
 */

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasNextPage: boolean;
}

export interface ApiError {
  statusCode: number;
  message: string;
  error?: string;
  details?: Record<string, string[]>;
}

export type Rank =
  | "Silver"
  | "Gold Nova"
  | "Master Guardian"
  | "Legendary Eagle"
  | "Supreme"
  | "Global Elite";

export interface User {
  id: string;
  username: string;
  email: string;
  avatarUrl: string | null;
  steamId: string | null;
  elo: number;
  rank: Rank;
  role: "USER" | "MODERATOR" | "ADMIN";
  createdAt: string;
}

export type ServerStatus = "online" | "offline" | "full" | "maintenance";

export interface GameServer {
  id: string;
  name: string;
  map: string;
  region: string;
  players: number;
  maxPlayers: number;
  status: ServerStatus;
  ip: string;
  gameMode: string;
}

export type MatchStatus = "queued" | "live" | "finished" | "cancelled";

export interface Match {
  id: string;
  map: string;
  status: MatchStatus;
  teamA: string;
  teamB: string;
  scoreA: number;
  scoreB: number;
  startedAt: string | null;
}

export type Nullable<T> = T | null;
export type Maybe<T> = T | undefined;
