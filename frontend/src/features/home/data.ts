import type { EventItem, LiveMatch, NewsItem, TopPlayer } from "./types";

/** Demo content for the homepage. Swap for live API data when the backend lands. */

export const TOP_PLAYERS: TopPlayer[] = [
  { id: "1", rank: 1, username: "ShroudWannabe", avatarColor: "from-amber-400 to-orange-600", elo: 3284, tier: "Global Elite", kd: 1.84, winRate: 71, trend: "up" },
  { id: "2", rank: 2, username: "n0scope_tr", avatarColor: "from-sky-400 to-indigo-600", elo: 3156, tier: "Global Elite", kd: 1.72, winRate: 68, trend: "up" },
  { id: "3", rank: 3, username: "AWP_Sultan", avatarColor: "from-emerald-400 to-teal-600", elo: 3041, tier: "Supreme", kd: 1.65, winRate: 66, trend: "same" },
  { id: "4", rank: 4, username: "clutchKing", avatarColor: "from-fuchsia-400 to-purple-600", elo: 2978, tier: "Supreme", kd: 1.58, winRate: 64, trend: "down" },
  { id: "5", rank: 5, username: "EntryFragger", avatarColor: "from-rose-400 to-red-600", elo: 2890, tier: "Legendary Eagle", kd: 1.51, winRate: 62, trend: "up" },
];

export const LATEST_NEWS: NewsItem[] = [
  {
    id: "1",
    slug: "sezon-1-basladi",
    title: "Sezon 1 Başladı: Yeni Harita Havuzu ve Ödüller",
    excerpt:
      "ELO sıfırlandı, Battle Pass yenilendi ve ödül havuzu ₺250.000'e yükseldi. Yeni sezonun tüm detayları burada.",
    category: "Duyuru",
    date: "2026-06-10",
    readingMinutes: 4,
    accent: "from-primary/30 to-orange-600/10",
  },
  {
    id: "2",
    slug: "anticheat-2-0",
    title: "Anti-Cheat 2.0: Çekirdek Seviye Koruma Devrede",
    excerpt:
      "Yeni nesil anti-cheat motorumuz ile hile tespiti %40 daha hızlı. Yapay zeka destekli davranış analizi nasıl çalışıyor?",
    category: "Güncelleme",
    date: "2026-06-06",
    readingMinutes: 6,
    accent: "from-emerald-500/25 to-teal-600/10",
  },
  {
    id: "3",
    slug: "yaz-kupasi-2026",
    title: "Yaz Kupası 2026 Kayıtları Açıldı",
    excerpt:
      "80 takım, tek eleme bracket ve canlı yayın. Şampiyonu bekleyen ₺100.000 ödül için takımını topla.",
    category: "Turnuva",
    date: "2026-06-02",
    readingMinutes: 3,
    accent: "from-sky-500/25 to-indigo-600/10",
  },
];

export const UPCOMING_EVENTS: EventItem[] = [
  {
    id: "1",
    title: "Yaz Kupası 2026 — Eleme Turu",
    type: "Turnuva",
    date: "2026-07-01T18:00:00Z",
    prize: "₺100.000",
    slots: { taken: 62, total: 80 },
    status: "Kayıtlar Açık",
  },
  {
    id: "2",
    title: "Topluluk Gecesi: Retake Maratonu",
    type: "Topluluk",
    date: "2026-06-20T19:30:00Z",
    slots: { taken: 140, total: 200 },
    status: "Yakında",
  },
  {
    id: "3",
    title: "Sezon 1 Finali — Canlı Yayın",
    type: "Sezon",
    date: "2026-09-15T17:00:00Z",
    prize: "₺50.000",
    slots: { taken: 16, total: 16 },
    status: "Yakında",
  },
];

/** Seed used by the live status bar before/instead of a socket connection. */
export const LIVE_MATCH_SEED: LiveMatch = {
  map: "de_mirage",
  mode: "Competitive",
  teamA: "Team Falcon",
  teamB: "Team Vortex",
  scoreA: 11,
  scoreB: 8,
  round: 20,
  ping: 12,
  players: 1284,
};
