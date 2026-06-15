import type { ClanStatRow, PlayerStatRow } from "./types";

/**
 * Deterministic mock dataset. A seeded PRNG keeps the generated values stable
 * across server render and client hydration (no Math.random at module scope).
 * Swap this module for real API calls (`/stats/leaderboard`) when available.
 */
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const FIRST = [
  "shroud", "n0scope", "AWP", "clutch", "entry", "flick", "ghost", "neo", "zen",
  "blast", "fury", "venom", "raptor", "echo", "nova", "rogue", "spectre", "drift",
  "havoc", "pixel", "storm", "frost", "ember", "viper", "onyx", "razor", "saint",
  "titan", "wolf", "ace",
];
const LAST = [
  "Sultan", "Ninja", "King", "Master", "God", "Lord", "Prime", "X", "TR", "EU",
  "Pro", "_61", "tr", "exe", "hd", "ttv", "gg", "99", "Z", "v2",
];

const AVATARS = [
  "from-amber-400 to-orange-600",
  "from-sky-400 to-indigo-600",
  "from-emerald-400 to-teal-600",
  "from-fuchsia-400 to-purple-600",
  "from-rose-400 to-red-600",
  "from-cyan-400 to-blue-600",
  "from-lime-400 to-green-600",
  "from-violet-400 to-indigo-700",
];

const REGIONS = ["EU-West", "EU-East", "TR", "NA", "ASIA", "MENA"];

const CLAN_NAMES = [
  ["Falcon Esports", "FLC"], ["Vortex Gaming", "VTX"], ["Phoenix Rising", "PHX"],
  ["Iron Wolves", "IRW"], ["Nova Collective", "NVA"], ["Shadow Syndicate", "SHD"],
  ["Crimson Order", "CRM"], ["Apex Legends", "APX"], ["Storm Riders", "STM"],
  ["Quantum Squad", "QTM"], ["Titan Forge", "TTN"], ["Eclipse", "ECL"],
  ["Velocity", "VLC"], ["Mirage Kings", "MRG"], ["Zenith", "ZEN"], ["Onyx Pact", "ONX"],
];

function tierFor(points: number): string {
  if (points >= 3000) return "Global Elite";
  if (points >= 2600) return "Supreme";
  if (points >= 2200) return "Legendary Eagle";
  if (points >= 1700) return "Master Guardian";
  if (points >= 1100) return "Gold Nova";
  return "Silver";
}

function buildPlayers(): PlayerStatRow[] {
  const rand = mulberry32(20260601);
  const count = 64;
  const rows: PlayerStatRow[] = [];

  for (let i = 0; i < count; i++) {
    const name = `${FIRST[Math.floor(rand() * FIRST.length)]}${LAST[Math.floor(rand() * LAST.length)]}`;
    const skill = 1 - i / count + rand() * 0.35; // top entries skew higher
    const playtimeHours = Math.round(400 + skill * 2600 + rand() * 300);
    const kills = Math.round(playtimeHours * (8 + skill * 9) + rand() * 2000);
    const hsPct = Math.round(38 + skill * 30 + rand() * 6);
    const headshots = Math.round(kills * (hsPct / 100));
    const rankPoints = Math.round(900 + skill * 2400 + rand() * 200);

    rows.push({
      id: `p${i + 1}`,
      name: `${name}${i % 9 === 0 ? i : ""}`,
      avatarColor: AVATARS[i % AVATARS.length],
      region: REGIONS[Math.floor(rand() * REGIONS.length)],
      tier: tierFor(rankPoints),
      level: Math.round(20 + skill * 75 + rand() * 8),
      clanTag: rand() > 0.45 ? CLAN_NAMES[Math.floor(rand() * CLAN_NAMES.length)][1] : undefined,
      kills,
      headshots,
      playtimeHours,
      mvp: Math.round(kills / (45 + rand() * 25)),
      rankPoints,
      xp: Math.round(playtimeHours * (900 + skill * 700) + rand() * 5000),
      coins: Math.round(skill * 240000 + rand() * 40000),
      kd: Number((1.0 + skill * 1.1 + rand() * 0.2).toFixed(2)),
      hsPct,
      winRate: Math.round(45 + skill * 28 + rand() * 6),
    });
  }
  return rows;
}

function buildClans(): ClanStatRow[] {
  const rand = mulberry32(773311);
  return CLAN_NAMES.map(([name, tag], i) => {
    const skill = 1 - i / CLAN_NAMES.length + rand() * 0.3;
    const members = Math.round(18 + skill * 30 + rand() * 6);
    return {
      id: `c${i + 1}`,
      name,
      tag,
      avatarColor: AVATARS[i % AVATARS.length],
      region: REGIONS[Math.floor(rand() * REGIONS.length)],
      members,
      level: Math.round(8 + skill * 30),
      wins: Math.round(skill * 1800 + rand() * 200),
      score: Math.round(skill * 480000 + rand() * 60000),
    };
  });
}

export const PLAYERS: PlayerStatRow[] = buildPlayers();
export const CLANS: ClanStatRow[] = buildClans();
