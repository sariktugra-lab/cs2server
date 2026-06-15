import type { GameServer } from "@/types";

export type { GameServer };

export interface ServerFilters {
  region?: string;
  gameMode?: string;
  search?: string;
}
