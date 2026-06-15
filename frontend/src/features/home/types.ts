import type { Rank } from "@/types";

export interface TopPlayer {
  id: string;
  rank: number;
  username: string;
  avatarColor: string; // gradient seed for the avatar fallback
  elo: number;
  tier: Rank;
  kd: number;
  winRate: number;
  trend: "up" | "down" | "same";
}

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO
  readingMinutes: number;
  accent: string; // tailwind gradient classes
}

export interface EventItem {
  id: string;
  title: string;
  type: "Turnuva" | "Topluluk" | "Sezon";
  date: string; // ISO
  prize?: string;
  slots: { taken: number; total: number };
  status: "Yakında" | "Kayıtlar Açık" | "Canlı";
}

export interface LiveMatch {
  map: string;
  mode: string;
  teamA: string;
  teamB: string;
  scoreA: number;
  scoreB: number;
  round: number;
  ping: number;
  players: number;
}
