import type {
  Archetype,
  PlayerStatsInput,
  SimilarPlayer,
  TraitScores,
} from "./types";

const vec = (p: Partial<TraitScores>): TraitScores => ({
  aggression: 50,
  teamplay: 50,
  sniper: 50,
  support: 50,
  clutch: 50,
  entry: 50,
  patience: 50,
  risk: 50,
  utility: 50,
  gameiq: 50,
  ...p,
});

/** Current player's per-round stat averages (would come from the stats API). */
export const PLAYER_STATS: PlayerStatsInput = {
  kd: 1.84,
  adr: 92,
  kast: 74,
  hsPct: 62,
  openingAttempts: 0.22,
  openingSuccess: 61,
  awpRatio: 0.46,
  clutchAttempts: 3.1,
  clutchWon: 38,
  utilityDamagePerRound: 6.5,
  flashAssistsPerRound: 0.12,
  assistsPerRound: 0.18,
  tradePct: 64,
  survivalRate: 41,
  winRate: 68,
};

/** Last week's stats — drives the weekly DNA delta. */
export const PLAYER_STATS_LAST_WEEK: PlayerStatsInput = {
  ...PLAYER_STATS,
  adr: 86,
  openingSuccess: 55,
  awpRatio: 0.42,
  clutchWon: 31,
  utilityDamagePerRound: 5.2,
  kast: 71,
  survivalRate: 44,
};

export const ARCHETYPES: Archetype[] = [
  { id: "awp-operator", name: "AWP Operatörü", tagline: "Hat tutan, sabırlı nişancı", vector: vec({ sniper: 92, patience: 80, gameiq: 78, aggression: 55, entry: 60, clutch: 72 }) },
  { id: "entry-fragger", name: "Entry Fragger", tagline: "İlk teması açan saldırgan", vector: vec({ aggression: 92, entry: 90, risk: 85, teamplay: 65, patience: 30, gameiq: 60 }) },
  { id: "igl-brain", name: "IGL / Beyin", tagline: "Sahada karar veren lider", vector: vec({ gameiq: 92, teamplay: 88, support: 80, utility: 82, aggression: 45, patience: 75 }) },
  { id: "support-lurker", name: "Support / Lurker", tagline: "Yer açan, besleyen oyuncu", vector: vec({ support: 90, utility: 88, patience: 82, teamplay: 80, aggression: 38, gameiq: 72 }) },
  { id: "rifler", name: "Rifler", tagline: "Dengeli, çok yönlü frag", vector: vec({ aggression: 72, teamplay: 75, entry: 70, gameiq: 70, clutch: 65, utility: 60 }) },
  { id: "clutch-god", name: "Clutch Tanrısı", tagline: "Dezavantajı çeviren soğukkanlı", vector: vec({ clutch: 92, gameiq: 85, patience: 80, aggression: 60, risk: 55, teamplay: 60 }) },
];

export const SIMILAR_POOL: SimilarPlayer[] = [
  { id: "s1", name: "Apex_s1mple", avatarColor: "from-sky-400 to-indigo-600", pro: true, vector: vec({ aggression: 84, sniper: 90, clutch: 88, entry: 80, gameiq: 86, risk: 78 }) },
  { id: "s2", name: "ZywOo_TR", avatarColor: "from-rose-400 to-red-600", pro: true, vector: vec({ sniper: 88, clutch: 84, gameiq: 88, patience: 78, aggression: 70 }) },
  { id: "s3", name: "device_eu", avatarColor: "from-cyan-400 to-blue-600", pro: true, vector: vec({ sniper: 90, patience: 88, gameiq: 84, aggression: 48, support: 62 }) },
  { id: "s4", name: "NiKo_rifle", avatarColor: "from-amber-400 to-orange-600", pro: true, vector: vec({ aggression: 86, entry: 84, gameiq: 82, teamplay: 70, risk: 76 }) },
  { id: "s5", name: "Twistzz_entry", avatarColor: "from-emerald-400 to-teal-600", pro: true, vector: vec({ entry: 88, aggression: 80, teamplay: 82, support: 60, gameiq: 74 }) },
  { id: "s6", name: "karrigan_igl", avatarColor: "from-violet-400 to-purple-600", pro: false, vector: vec({ gameiq: 90, teamplay: 86, support: 84, utility: 80, aggression: 40 }) },
  { id: "s7", name: "Sniper_Sultan", avatarColor: "from-fuchsia-400 to-purple-600", pro: false, vector: vec({ sniper: 86, patience: 76, clutch: 70, gameiq: 72, aggression: 58 }) },
  { id: "s8", name: "support_main", avatarColor: "from-lime-400 to-green-600", pro: false, vector: vec({ support: 88, utility: 86, teamplay: 82, patience: 80, aggression: 36 }) },
];
