export const BASE_TS = Date.UTC(2026, 5, 14, 16, 0, 0);
const min = 60_000;
const hour = 60 * min;

function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const series = (seed: number, n: number, base: number, vary: number, trend = 0) => {
  const rand = mulberry32(seed);
  return Array.from({ length: n }, (_, i) =>
    Math.round(base + trend * i + (rand() - 0.5) * vary),
  );
};

// --- Dashboard ------------------------------------------------------------
export const DASHBOARD = {
  playersOnline: 1284,
  activeServers: 18,
  dailyLogins: 8420,
  newRegistrations: 312,
  coinSupply: 48_200_000,
  casesOpened: 1940,
  activeTournaments: 3,
  battlePassSeason: 1,
  battlePassActiveUsers: 18450,
  pendingSupport: 27,
  aiAlerts: 6,
  modAlerts: 14,
  revenueToday: 18450,
  health: { cpu: 42, ram: 61, redis: "online" as const, db: "online" as const, latencyMs: 12 },
  playersTrend: series(11, 24, 1100, 220, 6),
};

export const RECENT_PURCHASES = [
  { id: "p1", user: "noscope_ninja", item: "VIP Gold (30 Gün)", amount: 9000, ts: BASE_TS - 4 * min },
  { id: "p2", user: "AWP_Sultan", item: "Phoenix Kasası", amount: 900, ts: BASE_TS - 11 * min },
  { id: "p3", user: "clutchKing", item: "Premium Battle Pass", amount: 12000, ts: BASE_TS - 23 * min },
  { id: "p4", user: "frostBite", item: "Neon Çerçeve", amount: 2200, ts: BASE_TS - 38 * min },
  { id: "p5", user: "entryFragger", item: "Standart Anahtar", amount: 600, ts: BASE_TS - 52 * min },
];

export const AI_ALERTS = [
  { id: "ai1", level: "high" as const, title: "Olası aim-bot tespiti", detail: "player#3481 — %94 güven", ts: BASE_TS - 6 * min },
  { id: "ai2", level: "medium" as const, title: "Anormal coin akışı", detail: "kullanıcı transfer paterni", ts: BASE_TS - 18 * min },
  { id: "ai3", level: "low" as const, title: "Toxicity artışı", detail: "de_mirage sohbet kanalı", ts: BASE_TS - 41 * min },
];

export const MOD_ALERTS = [
  { id: "m1", title: "14 rapor edilen içerik", detail: "moderasyon kuyruğunda", ts: BASE_TS - 9 * min },
  { id: "m2", title: "Spam dalgası", detail: "forum: 'Ücretsiz skin'", ts: BASE_TS - 26 * min },
];

// --- Analytics ------------------------------------------------------------
export const ANALYTICS = {
  playerGrowth: series(21, 30, 90000, 6000, 1200),
  revenue: series(22, 30, 12000, 4000, 250),
  coinCirculation: series(23, 30, 4_000_000, 600_000, 30000),
  dau: series(24, 30, 42000, 6000, 200),
  wau: series(25, 12, 120000, 12000, 1500),
  marketSales: series(26, 30, 850, 220, 6),
  tournamentParticipation: series(27, 12, 600, 160, 12),
  battlePass: { free: 78000, premium: 18450, avgTier: 42, completion: 23 },
  revenueBySource: [
    { label: "Battle Pass", value: 42, color: "var(--chart-1)" },
    { label: "Kasalar", value: 28, color: "var(--chart-2)" },
    { label: "VIP", value: 18, color: "var(--chart-3)" },
    { label: "Market", value: 12, color: "var(--chart-4)" },
  ],
  retention: { d1: 48, d7: 31, d30: 19 },
};

// --- Users ----------------------------------------------------------------
export type UserStatus = "active" | "banned" | "muted";
export interface AdminUser {
  id: string;
  username: string;
  email: string;
  role: string;
  status: UserStatus;
  level: number;
  coins: number;
  vip: boolean;
  country: string;
  lastLogin: number;
  device: string;
}

const NAMES = ["noscope_ninja", "AWP_Sultan", "clutchKing", "frostBite", "entryFragger", "ghostByte", "zenMode", "venomX", "raptor99", "echoFox", "novaPrime", "spectreHD"];
const COUNTRIES = ["TR", "DE", "US", "FR", "SE", "PL", "BR"];
const DEVICES = ["Windows 11", "Windows 10", "macOS", "Linux"];

export const ADMIN_USERS: AdminUser[] = (() => {
  const rand = mulberry32(303);
  return NAMES.map((username, i) => ({
    id: `u${i + 1}`,
    username,
    email: `${username}@cs2server.gg`,
    role: i === 0 ? "VIP" : i % 5 === 0 ? "MODERATOR" : "USER",
    status: (i % 7 === 3 ? "banned" : i % 5 === 2 ? "muted" : "active") as UserStatus,
    level: Math.round(10 + rand() * 90),
    coins: Math.round(rand() * 200000),
    vip: rand() > 0.6,
    country: COUNTRIES[Math.floor(rand() * COUNTRIES.length)],
    lastLogin: BASE_TS - Math.round(rand() * 72) * hour,
    device: DEVICES[Math.floor(rand() * DEVICES.length)],
  }));
})();

// --- Moderation queue -----------------------------------------------------
export type ModType = "chat" | "forum" | "profile" | "report" | "spam" | "ad";
export interface ModItem {
  id: string;
  type: ModType;
  author: string;
  content: string;
  aiRisk: number; // 0..100
  reason: string;
  ts: number;
}

export const MOD_QUEUE: ModItem[] = [
  { id: "q1", type: "chat", author: "toxic_guy", content: "git buradan noob, rapor at bakalım", aiRisk: 88, reason: "Toxicity", ts: BASE_TS - 2 * min },
  { id: "q2", type: "ad", author: "skinSeller", content: "ucuz skin → t.me/skinshop linkten al", aiRisk: 95, reason: "Reklam / Spam", ts: BASE_TS - 5 * min },
  { id: "q3", type: "forum", author: "randomUser", content: "Bu hile programı banlanmıyor mu?", aiRisk: 41, reason: "Şüpheli içerik", ts: BASE_TS - 9 * min },
  { id: "q4", type: "profile", author: "edgyName", content: "Profil sloganı: [uygunsuz ifade]", aiRisk: 72, reason: "Uygunsuz içerik", ts: BASE_TS - 14 * min },
  { id: "q5", type: "spam", author: "botAccount77", content: "AAAA AAAA AAAA spam spam spam", aiRisk: 99, reason: "Spam", ts: BASE_TS - 18 * min },
  { id: "q6", type: "report", author: "fairPlayer", content: "player#3481 duvar arkasından görüyor", aiRisk: 64, reason: "Hile şikayeti", ts: BASE_TS - 22 * min },
  { id: "q7", type: "chat", author: "casualGamer", content: "iyi oyundu gg wp", aiRisk: 6, reason: "Otomatik tarama", ts: BASE_TS - 28 * min },
  { id: "q8", type: "ad", author: "promoBot", content: "Bedava coin için bio'daki linke tıkla", aiRisk: 91, reason: "Reklam", ts: BASE_TS - 33 * min },
];

// --- AI center ------------------------------------------------------------
export const AI_CENTER = {
  models: [
    { id: "anticheat-v2", name: "Anti-Cheat v2", task: "Hile tespiti", status: "active", accuracy: 94 },
    { id: "moderation-llm", name: "Moderation LLM", task: "İçerik moderasyonu", status: "active", accuracy: 89 },
    { id: "coach-llm", name: "AI Coach", task: "Oyuncu koçluğu", status: "active", accuracy: 82 },
    { id: "news-llm", name: "News Generator", task: "Haber üretimi", status: "paused", accuracy: 0 },
  ],
  usage: { today: 18420, month: 412000, cost: 184, tokens: "2.1M" },
  usageTrend: series(31, 24, 700, 240, 6),
  history: [
    { id: "h1", type: "ANTICHEAT", target: "player#3481", confidence: 94, flagged: true, ts: BASE_TS - 6 * min },
    { id: "h2", type: "MODERATION", target: "chat#mirage", confidence: 88, flagged: true, ts: BASE_TS - 12 * min },
    { id: "h3", type: "BEHAVIOR", target: "user u7", confidence: 61, flagged: false, ts: BASE_TS - 30 * min },
    { id: "h4", type: "HIGHLIGHT", target: "match SEED-0001", confidence: 77, flagged: false, ts: BASE_TS - 55 * min },
  ],
  prompts: [
    { id: "pr1", name: "Moderasyon Sistem Promptu", updated: BASE_TS - 2 * 24 * hour },
    { id: "pr2", name: "Haber Üretim Şablonu", updated: BASE_TS - 5 * 24 * hour },
    { id: "pr3", name: "Koç Geri Bildirim Promptu", updated: BASE_TS - 8 * 24 * hour },
  ],
};

// --- Logs -----------------------------------------------------------------
export type LogCat = "login" | "admin" | "coin" | "ban" | "market" | "ai" | "system";
export interface AdminLog {
  id: string;
  cat: LogCat;
  actor: string;
  action: string;
  detail: string;
  ts: number;
}

export const ADMIN_LOGS: AdminLog[] = [
  { id: "g1", cat: "ban", actor: "admin", action: "USER_BAN", detail: "toxic_guy — Toxicity (72h)", ts: BASE_TS - 3 * min },
  { id: "g2", cat: "coin", actor: "economy_manager", action: "COIN_GRANT", detail: "noscope_ninja +5000", ts: BASE_TS - 8 * min },
  { id: "g3", cat: "ai", actor: "system", action: "AI_FLAG", detail: "anticheat-v2 → player#3481", ts: BASE_TS - 6 * min },
  { id: "g4", cat: "market", actor: "AWP_Sultan", action: "PURCHASE", detail: "Phoenix Kasası -900", ts: BASE_TS - 11 * min },
  { id: "g5", cat: "login", actor: "clutchKing", action: "LOGIN", detail: "IP 85.95.x.x · Windows 11", ts: BASE_TS - 14 * min },
  { id: "g6", cat: "admin", actor: "developer", action: "SETTINGS_UPDATE", detail: "Bakım modu kapatıldı", ts: BASE_TS - 20 * min },
  { id: "g7", cat: "coin", actor: "admin", action: "COIN_BURN", detail: "Enflasyon düzeltmesi -120000", ts: BASE_TS - 26 * min },
  { id: "g8", cat: "system", actor: "system", action: "BACKUP", detail: "PostgreSQL günlük yedek tamam", ts: BASE_TS - 60 * min },
  { id: "g9", cat: "market", actor: "frostBite", action: "MARKET_SELL", detail: "AK-47 Redline +2280", ts: BASE_TS - 70 * min },
  { id: "g10", cat: "admin", actor: "moderator", action: "CONTENT_REMOVE", detail: "Forum spam konusu silindi", ts: BASE_TS - 80 * min },
];
