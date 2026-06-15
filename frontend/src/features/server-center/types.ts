export type ServerStatus = "online" | "offline" | "maintenance";
export type Team = "CT" | "T";
export type RoundPhase = "freeze" | "live" | "planted" | "over";

export interface RoundInfo {
  number: number;
  maxRounds: number;
  phase: RoundPhase;
  timeLeftSec: number;
  bombPlanted: boolean;
}

export interface ServerLiveState {
  serverId: string;
  name: string;
  ip: string;
  region: string;
  map: string;
  gameMode: string;
  status: ServerStatus;
  players: number;
  maxPlayers: number;
  scoreCT: number;
  scoreT: number;
  ping: number; // ms
  fps: number; // server fps (svfps)
  tickrate: number;
  cpu: number; // %
  ram: number; // %
  ramUsedGB: number;
  ramTotalGB: number;
  uptimeSec: number;
  round: RoundInfo;
}

export interface KillFeedEntry {
  id: string;
  killer: string;
  killerTeam: Team;
  victim: string;
  victimTeam: Team;
  weapon: string;
  headshot: boolean;
  ts: number;
}

export interface MvpInfo {
  name: string;
  avatarColor: string;
  team: Team;
  kills: number;
  deaths: number;
  score: number;
}

export interface ConnectionEvent {
  id: string;
  name: string;
  avatarColor: string;
  action: "connected" | "disconnected";
  ping: number;
  ts: number;
}

export interface HistoryPoint {
  t: number; // sequence index
  players: number;
  fps: number;
  tick: number;
  cpu: number;
  ram: number;
  ping: number;
}

export interface MapHistoryEntry {
  id: string;
  map: string;
  mode: string;
  winner: Team;
  scoreCT: number;
  scoreT: number;
  durationMin: number;
  endedAt: number;
}

export interface PlayerHistoryEntry {
  id: string;
  name: string;
  avatarColor: string;
  map: string;
  kills: number;
  deaths: number;
  assists: number;
  result: "win" | "loss";
  durationMin: number;
  joinedAt: number;
}

export type DataSource = "connecting" | "socket" | "simulation" | "paused";

/** Aggregate snapshot consumed by the dashboard. */
export interface ServerCenterSnapshot {
  live: ServerLiveState;
  killFeed: KillFeedEntry[];
  mvp: MvpInfo;
  connections: ConnectionEvent[];
  history: HistoryPoint[];
}
