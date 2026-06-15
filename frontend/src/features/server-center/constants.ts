/** Socket.io event names — mirror these on the game-server emitter. */
export const SOCKET_EVENTS = {
  subscribe: "server:subscribe",
  unsubscribe: "server:unsubscribe",
  snapshot: "server:snapshot", // full ServerCenterSnapshot
  metrics: "server:metrics", // partial ServerLiveState
  kill: "server:kill", // KillFeedEntry
  round: "server:round", // RoundInfo
  connection: "server:connection", // ConnectionEvent
  mvp: "server:mvp", // MvpInfo
} as const;

export const REGIONS = ["EU-West", "TR", "NA"] as const;

export interface ServerMeta {
  id: string;
  name: string;
  ip: string;
  region: string;
  gameMode: string;
  maxPlayers: number;
  tickrate: number;
}

export const SERVERS: ServerMeta[] = [
  { id: "eu-comp-1", name: "EU Competitive #1", ip: "185.10.20.30:27015", region: "EU-West", gameMode: "Competitive", maxPlayers: 10, tickrate: 128 },
  { id: "tr-retake-1", name: "TR Retake #1", ip: "85.95.40.10:27016", region: "TR", gameMode: "Retake", maxPlayers: 10, tickrate: 128 },
  { id: "na-dm-1", name: "NA Deathmatch #1", ip: "172.16.5.10:27015", region: "NA", gameMode: "Deathmatch", maxPlayers: 16, tickrate: 64 },
];

export const MAPS = [
  "de_mirage",
  "de_dust2",
  "de_inferno",
  "de_nuke",
  "de_ancient",
  "de_anubis",
  "de_vertigo",
  "de_overpass",
];

export const WEAPONS = [
  "ak47", "m4a1", "awp", "deagle", "usp_silencer", "glock",
  "famas", "galilar", "mp9", "knife", "hegrenade", "ssg08",
];

export const HEADSHOT_WEAPONS = new Set(["ak47", "awp", "deagle", "m4a1"]);

export const PLAYER_NAMES = [
  "ShroudWannabe", "n0scope_tr", "AWP_Sultan", "clutchKing", "EntryFragger",
  "ghostByte", "zenMode", "blastoise", "furyRoad", "venomX", "raptor99",
  "echoFox", "novaPrime", "rogueOne", "spectreHD", "driftKing", "havocReign",
  "pixelPusher", "stormBreaker", "frostBite", "emberAce", "viperGG",
];

export const AVATAR_COLORS = [
  "from-amber-400 to-orange-600",
  "from-sky-400 to-indigo-600",
  "from-emerald-400 to-teal-600",
  "from-fuchsia-400 to-purple-600",
  "from-rose-400 to-red-600",
  "from-cyan-400 to-blue-600",
];

export const MAX_HISTORY = 40;
export const MAX_KILLFEED = 12;
export const MAX_CONNECTIONS = 8;

export const weaponLabel = (w: string): string =>
  ({
    ak47: "AK-47",
    m4a1: "M4A1-S",
    awp: "AWP",
    deagle: "Desert Eagle",
    usp_silencer: "USP-S",
    glock: "Glock-18",
    famas: "FAMAS",
    galilar: "Galil AR",
    mp9: "MP9",
    knife: "Knife",
    hegrenade: "HE Grenade",
    ssg08: "SSG 08",
  })[w] ?? w;
