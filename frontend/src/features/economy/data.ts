import type {
  LogEntry,
  OwnedItem,
  Purchase,
  StoreItem,
  Transaction,
  Wallet,
} from "./types";

/** Fixed reference time so seeded timestamps are stable across SSR/CSR. */
export const BASE_TS = Date.UTC(2026, 5, 14, 12, 0, 0);
const min = 60_000;
const hour = 60 * min;
const day = 24 * hour;

export const INITIAL_WALLET: Wallet = {
  balance: 24_500,
  locked: 0,
  lifetimeEarned: 186_400,
  lifetimeSpent: 161_900,
};

// ---------------------------------------------------------------------------
// Store catalogue
// ---------------------------------------------------------------------------
export const CATALOG: StoreItem[] = [
  // VIP / Premium
  { id: "vip-gold", name: "VIP Gold (30 Gün)", description: "Öncelikli sıra, %20 XP, özel rozet ve renkler.", category: "vip", rarity: "legendary", price: 9000, preview: "from-amber-400 to-orange-600", previewType: "gradient", durationDays: 30, tag: "Popüler", active: true },
  { id: "vip-silver", name: "VIP Silver (30 Gün)", description: "%10 XP bonusu ve VIP sunuculara erişim.", category: "vip", rarity: "epic", price: 5000, preview: "from-slate-300 to-slate-500", previewType: "gradient", durationDays: 30, active: true },
  { id: "premium-season", name: "Premium Sezon", description: "Tüm sezon premium Battle Pass hattı.", category: "premium", rarity: "epic", price: 7500, preview: "from-violet-500 to-purple-700", previewType: "gradient", durationDays: 90, tag: "Sınırlı", active: true },

  // Nickname colors
  { id: "nick-neon", name: "Neon Pembe Nick", description: "Sohbet ve skor tablosunda parlayan nick.", category: "nickname_color", rarity: "rare", price: 1800, preview: "oklch(0.72 0.2 350)", previewType: "color", active: true },
  { id: "nick-cyber", name: "Cyber Mavi Nick", description: "Soğuk neon mavi nick rengi.", category: "nickname_color", rarity: "uncommon", price: 1200, preview: "oklch(0.7 0.16 230)", previewType: "color", active: true },
  { id: "nick-gold", name: "Altın Nick", description: "Prestijli altın sarısı.", category: "nickname_color", rarity: "epic", price: 2600, preview: "oklch(0.82 0.15 85)", previewType: "color", tag: "Yeni", active: true },

  // Chat colors
  { id: "chat-emerald", name: "Zümrüt Chat", description: "Mesajların zümrüt yeşili.", category: "chat_color", rarity: "uncommon", price: 1000, preview: "oklch(0.72 0.17 152)", previewType: "color", active: true },
  { id: "chat-crimson", name: "Kızıl Chat", description: "Dikkat çeken kızıl mesaj rengi.", category: "chat_color", rarity: "rare", price: 1500, preview: "oklch(0.64 0.21 25)", previewType: "color", active: true },

  // Avatar frames
  { id: "frame-dragon", name: "Ejderha Çerçeve", description: "Animasyonlu ejderha avatar çerçevesi.", category: "avatar_frame", rarity: "legendary", price: 4200, preview: "from-red-500 to-orange-600", previewType: "gradient", tag: "Popüler", active: true },
  { id: "frame-neon", name: "Neon Çerçeve", description: "Parlayan neon kenarlık.", category: "avatar_frame", rarity: "rare", price: 2200, preview: "from-sky-400 to-indigo-600", previewType: "gradient", active: true },

  // Banners
  { id: "banner-abyss", name: "Abyss Banner", description: "Derin mavi profil banner'ı.", category: "profile_banner", rarity: "rare", price: 2000, preview: "from-sky-600 to-indigo-800", previewType: "gradient", active: true },
  { id: "banner-inferno", name: "Inferno Banner", description: "Ateşli kırmızı profil banner'ı.", category: "profile_banner", rarity: "epic", price: 2800, preview: "from-rose-600 to-red-800", previewType: "gradient", discountPct: 15, tag: "İndirim", active: true },

  // Trails
  { id: "trail-fire", name: "Ateş İzi", description: "Hareket ederken ateş izi bırak.", category: "trail", rarity: "epic", price: 3200, preview: "from-orange-500 to-red-600", previewType: "gradient", active: true },
  { id: "trail-frost", name: "Buz İzi", description: "Buz kristali izi.", category: "trail", rarity: "rare", price: 2400, preview: "from-cyan-400 to-blue-600", previewType: "gradient", active: true },

  // Effects
  { id: "effect-lightning", name: "Şimşek Efekti", description: "Kill anında şimşek efekti.", category: "effect", rarity: "legendary", price: 4800, preview: "from-yellow-300 to-amber-500", previewType: "gradient", tag: "Sınırlı", active: true },
  { id: "effect-confetti", name: "Konfeti Efekti", description: "MVP olunca konfeti patlat.", category: "effect", rarity: "uncommon", price: 1400, preview: "from-fuchsia-400 to-pink-600", previewType: "gradient", active: true },

  // Music kits
  { id: "music-synth", name: "Synthwave Kiti", description: "Retro synthwave müzik kiti.", category: "music_kit", rarity: "rare", price: 2600, preview: "from-fuchsia-500 to-violet-700", previewType: "gradient", active: true },
  { id: "music-orchestral", name: "Orkestra Kiti", description: "Epik orkestral tema.", category: "music_kit", rarity: "epic", price: 3000, preview: "from-indigo-500 to-blue-700", previewType: "gradient", active: true },

  // Loot boxes + keys
  { id: "case-phoenix", name: "Phoenix Kasası", description: "Açmak için anahtar gerekir. Nadir kozmetikler içerir.", category: "loot_box", rarity: "rare", price: 900, preview: "from-orange-500 to-amber-600", previewType: "gradient", consumable: true, lootPoolId: "phoenix", requiresKey: true, tag: "Popüler", active: true },
  { id: "case-prisma", name: "Prisma Kasası", description: "Renkli premium kozmetik havuzu.", category: "loot_box", rarity: "epic", price: 1200, preview: "from-fuchsia-500 to-cyan-500", previewType: "gradient", consumable: true, lootPoolId: "prisma", requiresKey: true, active: true },
  { id: "key-standard", name: "Standart Anahtar", description: "Herhangi bir kasayı açar.", category: "case_key", rarity: "uncommon", price: 600, preview: "from-yellow-400 to-amber-600", previewType: "gradient", consumable: true, active: true },
];

export const getItem = (id: string) => CATALOG.find((i) => i.id === id);

/** Loot pools reference catalogue item ids; weights come from item rarity. */
export const LOOT_POOLS: Record<string, string[]> = {
  phoenix: ["nick-neon", "nick-gold", "frame-neon", "frame-dragon", "trail-fire", "effect-lightning"],
  prisma: ["chat-emerald", "chat-crimson", "banner-abyss", "banner-inferno", "music-synth", "effect-confetti"],
};

// ---------------------------------------------------------------------------
// Seed history
// ---------------------------------------------------------------------------
export const INITIAL_INVENTORY: OwnedItem[] = [
  { instanceId: "o1", itemId: "vip-silver", acquiredAt: BASE_TS - 12 * day, equipped: true, purchaseId: "pur1" },
  { instanceId: "o2", itemId: "nick-cyber", acquiredAt: BASE_TS - 9 * day, equipped: true, purchaseId: "pur2" },
  { instanceId: "o3", itemId: "frame-neon", acquiredAt: BASE_TS - 5 * day, equipped: false, purchaseId: "pur3" },
  { instanceId: "o4", itemId: "key-standard", acquiredAt: BASE_TS - 2 * day, equipped: false, quantity: 2 },
  { instanceId: "o5", itemId: "case-phoenix", acquiredAt: BASE_TS - 2 * day, equipped: false, quantity: 1 },
];

export const INITIAL_PURCHASES: Purchase[] = [
  { id: "pur1", itemId: "vip-silver", itemName: "VIP Silver (30 Gün)", category: "vip", price: 5000, status: "completed", createdAt: BASE_TS - 12 * day },
  { id: "pur2", itemId: "nick-cyber", itemName: "Cyber Mavi Nick", category: "nickname_color", price: 1200, status: "completed", createdAt: BASE_TS - 9 * day },
  { id: "pur3", itemId: "frame-neon", itemName: "Neon Çerçeve", category: "avatar_frame", price: 2200, status: "completed", createdAt: BASE_TS - 5 * day },
  { id: "pur4", itemId: "chat-crimson", itemName: "Kızıl Chat", category: "chat_color", price: 1500, status: "refunded", createdAt: BASE_TS - 4 * day, refundedAt: BASE_TS - 3 * day },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: "t1", type: "reward", amount: 750, balanceAfter: 24_500, description: "Günlük giriş ödülü", createdAt: BASE_TS - 6 * hour },
  { id: "t2", type: "transfer_in", amount: 1500, balanceAfter: 23_750, description: "Transfer alındı", counterparty: "AWP_Sultan", createdAt: BASE_TS - 1 * day },
  { id: "t3", type: "purchase", amount: -2200, balanceAfter: 22_250, description: "Neon Çerçeve", createdAt: BASE_TS - 5 * day, refId: "pur3" },
  { id: "t4", type: "refund", amount: 1350, balanceAfter: 24_450, description: "Kızıl Chat iadesi (%10 kesinti)", createdAt: BASE_TS - 3 * day, refId: "pur4" },
  { id: "t5", type: "purchase", amount: -1200, balanceAfter: 21_050, description: "Cyber Mavi Nick", createdAt: BASE_TS - 9 * day, refId: "pur2" },
  { id: "t6", type: "transfer_out", amount: -800, balanceAfter: 20_250, description: "Transfer gönderildi", counterparty: "clutchKing", createdAt: BASE_TS - 10 * day },
];

export const INITIAL_LOGS: LogEntry[] = [
  { id: "l1", level: "success", actor: "user", action: "REWARD_CLAIM", detail: "Günlük ödül +750 coin", createdAt: BASE_TS - 6 * hour },
  { id: "l2", level: "info", actor: "system", action: "TRANSFER_IN", detail: "AWP_Sultan → 1.500 coin", createdAt: BASE_TS - 1 * day },
  { id: "l3", level: "admin", actor: "admin", action: "REFUND", detail: "pur4 iadesi onaylandı", createdAt: BASE_TS - 3 * day },
];
