import {
  AVATAR_COLORS,
  HEADSHOT_WEAPONS,
  MAX_CONNECTIONS,
  MAX_HISTORY,
  MAX_KILLFEED,
  PLAYER_NAMES,
  WEAPONS,
} from "./constants";
import type {
  ConnectionEvent,
  KillFeedEntry,
  ServerCenterSnapshot,
  Team,
} from "./types";

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T>(arr: readonly T[]): T => arr[Math.floor(Math.random() * arr.length)];
const oppTeam = (t: Team): Team => (t === "CT" ? "T" : "CT");

let seq = 1;
const uid = (p: string) => `${p}-${Date.now().toString(36)}-${seq++}`;

/**
 * Produces the next per-second tick of a server snapshot. This mirrors exactly
 * what a real Socket.io game-server feed would push, so the dashboard renders
 * identically whether data is live or simulated.
 */
export function nextTick(prev: ServerCenterSnapshot): ServerCenterSnapshot {
  const live = { ...prev.live, round: { ...prev.live.round } };
  let killFeed = prev.killFeed;
  let connections = prev.connections;
  let mvp = prev.mvp;

  // --- Telemetry jitter ---
  live.uptimeSec += 1;
  live.ping = Math.round(clamp(live.ping + rnd(-2, 2), 6, 60));
  live.fps = Math.round(clamp(live.fps + rnd(-18, 18), live.tickrate, live.tickrate * 2.4));
  live.cpu = Math.round(clamp(live.cpu + rnd(-4, 4) + (Math.random() > 0.96 ? 18 : 0), 14, 98));
  live.ram = Math.round(clamp(live.ram + rnd(-1.5, 1.8), 32, 93));
  live.ramUsedGB = Number(((live.ram / 100) * live.ramTotalGB).toFixed(1));

  // --- Round clock ---
  live.round.timeLeftSec -= 1;
  if (!live.round.bombPlanted && live.round.phase === "live" && Math.random() > 0.985) {
    live.round.bombPlanted = true;
    live.round.phase = "planted";
    live.round.timeLeftSec = 40;
  }
  if (live.round.timeLeftSec <= 0) {
    // round resolved
    const ctWins = Math.random() > 0.5;
    if (ctWins) live.scoreCT += 1;
    else live.scoreT += 1;
    live.round.number = live.scoreCT + live.scoreT + 1;
    live.round.phase = "live";
    live.round.bombPlanted = false;
    live.round.timeLeftSec = 115;
    // halftime / match end reset
    if (live.scoreCT >= 13 || live.scoreT >= 13) {
      live.scoreCT = 0;
      live.scoreT = 0;
      live.round.number = 1;
    }
  }

  // --- Kill feed ---
  if (live.players >= 2 && Math.random() > 0.45) {
    const killerTeam = pick(["CT", "T"] as const);
    const weapon = pick(WEAPONS);
    const entry: KillFeedEntry = {
      id: uid("k"),
      killer: pick(PLAYER_NAMES),
      killerTeam,
      victim: pick(PLAYER_NAMES),
      victimTeam: oppTeam(killerTeam),
      weapon,
      headshot: HEADSHOT_WEAPONS.has(weapon) && Math.random() > 0.45,
      ts: Date.now(),
    };
    killFeed = [entry, ...prev.killFeed].slice(0, MAX_KILLFEED);

    // MVP nudges
    if (Math.random() > 0.7) {
      mvp = { ...mvp, kills: mvp.kills + 1, score: mvp.score + rnd(2, 6) };
    }
  }

  // --- Connections ---
  if (Math.random() > 0.86) {
    const connecting = live.players < live.maxPlayers && Math.random() > 0.4;
    const evt: ConnectionEvent = {
      id: uid("c"),
      name: pick(PLAYER_NAMES),
      avatarColor: pick(AVATAR_COLORS),
      action: connecting ? "connected" : "disconnected",
      ping: Math.round(rnd(8, 50)),
      ts: Date.now(),
    };
    connections = [evt, ...prev.connections].slice(0, MAX_CONNECTIONS);
    live.players = clamp(live.players + (connecting ? 1 : -1), 0, live.maxPlayers);
  }

  // --- History point ---
  const history = [
    ...prev.history.slice(-(MAX_HISTORY - 1)),
    {
      t: (prev.history[prev.history.length - 1]?.t ?? 0) + 1,
      players: live.players,
      fps: live.fps,
      tick: live.tickrate,
      cpu: live.cpu,
      ram: live.ram,
      ping: live.ping,
    },
  ];

  return { live, killFeed, connections, mvp, history };
}
