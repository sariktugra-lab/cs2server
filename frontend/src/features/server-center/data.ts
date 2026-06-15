import {
  AVATAR_COLORS,
  MAPS,
  MAX_HISTORY,
  PLAYER_NAMES,
  SERVERS,
  WEAPONS,
  HEADSHOT_WEAPONS,
  type ServerMeta,
} from "./constants";
import type {
  ConnectionEvent,
  HistoryPoint,
  KillFeedEntry,
  MapHistoryEntry,
  PlayerHistoryEntry,
  ServerCenterSnapshot,
  Team,
} from "./types";

export const BASE_TS = Date.UTC(2026, 5, 14, 18, 0, 0);
const min = 60_000;

function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};

const pick = <T>(rand: () => number, arr: readonly T[]): T =>
  arr[Math.floor(rand() * arr.length)];
const team = (rand: () => number): Team => (rand() > 0.5 ? "CT" : "T");

export function initialSnapshot(server: ServerMeta): ServerCenterSnapshot {
  const rand = mulberry32(hash(server.id));
  const map = pick(rand, MAPS);
  const players = Math.max(2, Math.round(server.maxPlayers * (0.6 + rand() * 0.4)));
  const scoreCT = Math.floor(rand() * 13);
  const scoreT = Math.floor(rand() * 13);
  const cpu = 28 + rand() * 30;
  const ram = 40 + rand() * 30;

  const history: HistoryPoint[] = Array.from({ length: MAX_HISTORY }, (_, i) => ({
    t: i,
    players: Math.max(2, Math.round(players + (rand() - 0.5) * 3)),
    fps: Math.round(server.tickrate * 2 + (rand() - 0.5) * 40),
    tick: server.tickrate,
    cpu: Math.round(cpu + (rand() - 0.5) * 16),
    ram: Math.round(ram + (rand() - 0.5) * 10),
    ping: Math.round(8 + rand() * 14),
  }));

  const killFeed: KillFeedEntry[] = Array.from({ length: 8 }, (_, i) => {
    const weapon = pick(rand, WEAPONS);
    return {
      id: `k${server.id}-${i}`,
      killer: pick(rand, PLAYER_NAMES),
      killerTeam: team(rand),
      victim: pick(rand, PLAYER_NAMES),
      victimTeam: team(rand),
      weapon,
      headshot: HEADSHOT_WEAPONS.has(weapon) && rand() > 0.4,
      ts: BASE_TS - i * 9000,
    };
  });

  const connections: ConnectionEvent[] = Array.from({ length: 6 }, (_, i) => ({
    id: `c${server.id}-${i}`,
    name: pick(rand, PLAYER_NAMES),
    avatarColor: pick(rand, AVATAR_COLORS),
    action: rand() > 0.35 ? "connected" : "disconnected",
    ping: Math.round(10 + rand() * 40),
    ts: BASE_TS - i * 45_000,
  }));

  const mvpName = pick(rand, PLAYER_NAMES);
  return {
    live: {
      serverId: server.id,
      name: server.name,
      ip: server.ip,
      region: server.region,
      map,
      gameMode: server.gameMode,
      status: "online",
      players,
      maxPlayers: server.maxPlayers,
      scoreCT,
      scoreT,
      ping: 12,
      fps: server.tickrate * 2,
      tickrate: server.tickrate,
      cpu: Math.round(cpu),
      ram: Math.round(ram),
      ramUsedGB: Number((ram / 100 * 16).toFixed(1)),
      ramTotalGB: 16,
      uptimeSec: Math.round(rand() * 400_000 + 50_000),
      round: {
        number: scoreCT + scoreT + 1,
        maxRounds: 24,
        phase: "live",
        timeLeftSec: 60 + Math.floor(rand() * 50),
        bombPlanted: false,
      },
    },
    killFeed,
    mvp: {
      name: mvpName,
      avatarColor: pick(rand, AVATAR_COLORS),
      team: team(rand),
      kills: 18 + Math.floor(rand() * 12),
      deaths: 8 + Math.floor(rand() * 8),
      score: 60 + Math.floor(rand() * 40),
    },
    connections,
    history,
  };
}

export const INITIAL_SNAPSHOTS: Record<string, ServerCenterSnapshot> =
  Object.fromEntries(SERVERS.map((s) => [s.id, initialSnapshot(s)]));

// --- Histories -------------------------------------------------------------
export function seedMapHistory(): MapHistoryEntry[] {
  const rand = mulberry32(424242);
  return Array.from({ length: 8 }, (_, i) => {
    const scoreCT = rand() > 0.5 ? 13 : Math.floor(rand() * 12);
    const scoreT = scoreCT === 13 ? Math.floor(rand() * 12) : 13;
    return {
      id: `mh${i}`,
      map: pick(rand, MAPS),
      mode: "Competitive",
      winner: scoreCT > scoreT ? "CT" : "T",
      scoreCT,
      scoreT,
      durationMin: 28 + Math.floor(rand() * 22),
      endedAt: BASE_TS - (i + 1) * 42 * min,
    };
  });
}

export function seedPlayerHistory(): PlayerHistoryEntry[] {
  const rand = mulberry32(987654);
  return Array.from({ length: 10 }, (_, i) => {
    const kills = 8 + Math.floor(rand() * 30);
    const deaths = 6 + Math.floor(rand() * 22);
    return {
      id: `ph${i}`,
      name: pick(rand, PLAYER_NAMES),
      avatarColor: pick(rand, AVATAR_COLORS),
      map: pick(rand, MAPS),
      kills,
      deaths,
      assists: Math.floor(rand() * 10),
      result: kills > deaths ? "win" : "loss",
      durationMin: 18 + Math.floor(rand() * 30),
      joinedAt: BASE_TS - (i + 1) * 12 * min,
    };
  });
}

export const MAP_HISTORY = seedMapHistory();
export const PLAYER_HISTORY = seedPlayerHistory();
