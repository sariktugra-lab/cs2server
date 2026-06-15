import { MAX_LEVEL, XP_PER_LEVEL } from "./constants";
import type {
  Achievement,
  AchievementCategory,
  AchievementTier,
  BattlePassLevel,
  Mission,
  Reward,
  RewardType,
} from "./types";

function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const RARITY_PREVIEW: Record<Reward["rarity"], string> = {
  common: "from-slate-500 to-slate-700",
  rare: "from-sky-500 to-indigo-700",
  epic: "from-fuchsia-500 to-purple-700",
  legendary: "from-amber-400 to-orange-600",
};

// ---------------------------------------------------------------------------
// 100-level track
// ---------------------------------------------------------------------------
function makeReward(level: number, track: "free" | "premium"): Reward {
  const milestone = level % 10 === 0;
  const five = level % 5 === 0;
  const rarity: Reward["rarity"] = milestone
    ? "legendary"
    : five
      ? "epic"
      : track === "premium"
        ? "rare"
        : "common";

  let type: RewardType;
  let amount: number | undefined;
  let label: string;

  if (milestone) {
    type = track === "premium" ? "frame" : "case";
    label = track === "premium" ? "Efsanevi Çerçeve" : "Premium Kasa";
  } else if (five) {
    type = track === "premium" ? "item" : "case";
    label = track === "premium" ? "Epik Skin" : "Kasa";
  } else if (track === "premium") {
    const r = level % 3;
    if (r === 0) {
      type = "coin";
      amount = 200 + (level % 7) * 50;
      label = `${amount} Coin`;
    } else if (r === 1) {
      type = "xp";
      amount = 500;
      label = "500 XP Boost";
    } else {
      type = "item";
      label = "Çıkartma";
    }
  } else {
    type = "coin";
    amount = 100 + (level % 5) * 25;
    label = `${amount} Coin`;
  }

  return { type, amount, label, rarity, preview: RARITY_PREVIEW[rarity] };
}

export const LEVELS: BattlePassLevel[] = Array.from(
  { length: MAX_LEVEL },
  (_, i) => {
    const level = i + 1;
    const milestone = level % 10 === 0;
    return {
      level,
      xpRequired: level * XP_PER_LEVEL,
      // free track has gaps to make premium feel rewarding
      free: level % 2 === 0 || milestone ? makeReward(level, "free") : undefined,
      premium: makeReward(level, "premium"),
      isMilestone: milestone,
    };
  },
);

// ---------------------------------------------------------------------------
// Player starting state
// ---------------------------------------------------------------------------
export const INITIAL_XP = 63_500; // → level 64, 500 XP into level
export const INITIAL_CLAIMED_FREE = Array.from({ length: 61 }, (_, i) => i + 1);
export const INITIAL_CLAIMED_PREMIUM: number[] = [];

// ---------------------------------------------------------------------------
// Missions
// ---------------------------------------------------------------------------
export const MISSIONS: Mission[] = [
  // Daily
  { id: "d1", type: "daily", title: "Günlük Frag", description: "20 kill yap", metric: "kills", target: 20, progress: 14, xp: 250, coins: 150, claimed: false, expiresInH: 11 },
  { id: "d2", type: "daily", title: "Keskin Göz", description: "10 headshot al", metric: "headshots", target: 10, progress: 10, xp: 250, coins: 150, claimed: false, expiresInH: 11 },
  { id: "d3", type: "daily", title: "Galibiyet", description: "1 maç kazan", metric: "wins", target: 1, progress: 1, xp: 300, coins: 200, claimed: true, expiresInH: 11 },
  { id: "d4", type: "daily", title: "Aktif Oyuncu", description: "45 dakika oyna", metric: "minutes", target: 45, progress: 30, xp: 200, coins: 100, claimed: false, expiresInH: 11 },

  // Weekly
  { id: "w1", type: "weekly", title: "Haftanın Nişancısı", description: "150 headshot", metric: "headshots", target: 150, progress: 98, xp: 1000, coins: 600, claimed: false, expiresInH: 96 },
  { id: "w2", type: "weekly", title: "Bomba İmha", description: "25 bomba defuse", metric: "defuses", target: 25, progress: 25, xp: 1000, coins: 600, claimed: false, expiresInH: 96 },
  { id: "w3", type: "weekly", title: "Galibiyet Serisi", description: "10 maç kazan", metric: "wins", target: 10, progress: 6, xp: 1200, coins: 800, claimed: false, expiresInH: 96 },

  // Monthly
  { id: "m1", type: "monthly", title: "Aylık Maraton", description: "5000 kill", metric: "kills", target: 5000, progress: 3120, xp: 5000, coins: 3000, claimed: false, expiresInH: 360 },
  { id: "m2", type: "monthly", title: "Sezon Tutkunu", description: "100 maç oyna", metric: "matches", target: 100, progress: 67, xp: 4000, coins: 2500, claimed: false, expiresInH: 360 },

  // Community
  { id: "c1", type: "community", title: "Topluluk Hedefi: Bomba", description: "Topluluk birlikte 1M bomba patlatsın", metric: "bombs", target: 1, progress: 1, xp: 1500, coins: 1000, claimed: false, shared: { current: 842_310, goal: 1_000_000 } },
  { id: "c2", type: "community", title: "Topluluk Hedefi: Maç", description: "Topluluk 500K maç tamamlasın", metric: "matches", target: 1, progress: 0, xp: 1500, coins: 1000, claimed: false, shared: { current: 500_000, goal: 500_000 } },

  // Clan
  { id: "cl1", type: "clan", title: "Klan Katkısı", description: "Klanına 5000 XP katkı yap", metric: "clan_xp", target: 5000, progress: 5000, xp: 2000, coins: 1200, claimed: false, shared: { current: 5000, goal: 5000 } },
  { id: "cl2", type: "clan", title: "Klan Savaşı", description: "Klan maçında 3 galibiyet", metric: "clan_wins", target: 3, progress: 1, xp: 2500, coins: 1500, claimed: false },

  // Special
  { id: "s1", type: "special", title: "Ignition Etkinliği", description: "Sezon haritasında 50 kill", metric: "kills", target: 50, progress: 50, xp: 3000, coins: 2000, claimed: false, expiresInH: 168 },
  { id: "s2", type: "special", title: "Gece Avı", description: "Gece modunda 5 maç kazan", metric: "wins", target: 5, progress: 2, xp: 3500, coins: 2200, claimed: false, expiresInH: 168 },
];

// ---------------------------------------------------------------------------
// Achievements (110+) — generated from tiered bases
// ---------------------------------------------------------------------------
interface Base {
  category: AchievementCategory;
  name: string;
  icon: string;
  targets: [number, number, number, number];
}

const BASES: Base[] = [
  { category: "combat", name: "Katil", icon: "skull", targets: [100, 1000, 10000, 50000] },
  { category: "combat", name: "Kafadan Vuruş", icon: "target", targets: [50, 500, 5000, 25000] },
  { category: "combat", name: "Keskin Nişancı", icon: "crosshair", targets: [25, 250, 2500, 12000] },
  { category: "combat", name: "Bıçakçı", icon: "sword", targets: [10, 50, 250, 1000] },
  { category: "combat", name: "Ace Avcısı", icon: "swords", targets: [1, 10, 50, 200] },
  { category: "objective", name: "Bomba Uzmanı", icon: "bomb", targets: [10, 100, 500, 2000] },
  { category: "objective", name: "İmha Uzmanı", icon: "shield", targets: [10, 100, 500, 2000] },
  { category: "objective", name: "Clutch Kralı", icon: "flame", targets: [5, 50, 250, 1000] },
  { category: "objective", name: "Rehine Kurtarıcı", icon: "users", targets: [5, 25, 100, 400] },
  { category: "progression", name: "Veteran", icon: "medal", targets: [10, 100, 500, 2000] },
  { category: "progression", name: "Seviye Avcısı", icon: "zap", targets: [10, 30, 60, 100] },
  { category: "progression", name: "Maraton", icon: "timer", targets: [50, 250, 1000, 3000] },
  { category: "progression", name: "Galibiyet Serisi", icon: "trophy", targets: [3, 7, 15, 30] },
  { category: "social", name: "Sosyal Kelebek", icon: "users", targets: [5, 25, 100, 500] },
  { category: "social", name: "Davetçi", icon: "gift", targets: [1, 5, 20, 50] },
  { category: "social", name: "Klan Üyesi", icon: "shield", targets: [1, 5, 15, 30] },
  { category: "economy", name: "Zengin", icon: "coins", targets: [10000, 100000, 500000, 2000000] },
  { category: "economy", name: "Tüccar", icon: "banknote", targets: [5, 50, 250, 1000] },
  { category: "economy", name: "Kasa Açan", icon: "box", targets: [5, 50, 200, 1000] },
  { category: "collection", name: "Skin Avcısı", icon: "gem", targets: [5, 25, 75, 200] },
  { category: "collection", name: "Rozet Toplayıcı", icon: "medal", targets: [3, 10, 25, 60] },
  { category: "collection", name: "Bıçak Koleksiyonu", icon: "sword", targets: [1, 5, 15, 40] },
  { category: "collection", name: "Eldiven Seti", icon: "star", targets: [1, 3, 8, 20] },
  { category: "special", name: "Sezon Şampiyonu", icon: "crown", targets: [1, 2, 3, 5] },
  { category: "special", name: "Turnuva Galibi", icon: "trophy", targets: [1, 3, 5, 10] },
  { category: "special", name: "Efsane", icon: "sparkles", targets: [1, 1, 1, 1] },
  { category: "special", name: "Erken Kuş", icon: "ticket", targets: [1, 1, 1, 1] },
];

const TIERS: AchievementTier[] = ["bronze", "silver", "gold", "diamond"];
const ROMAN = ["I", "II", "III", "IV"];
const POINTS = [10, 25, 50, 100];
const REWARD_XP = [250, 600, 1200, 2500];
const BASE_RARITY = [42, 18, 7, 2];
const UNLOCK_PROB = [0.82, 0.55, 0.3, 0.12];

const SEED_UNLOCK_TS = Date.UTC(2026, 5, 1, 12, 0, 0);

function buildAchievements(): Achievement[] {
  const rand = mulberry32(909090);
  const list: Achievement[] = [];

  for (const base of BASES) {
    for (let t = 0; t < 4; t++) {
      const tier = TIERS[t];
      const target = base.targets[t];
      const unlocked = rand() < UNLOCK_PROB[t];
      const current = unlocked
        ? target
        : Math.floor(target * (0.2 + rand() * 0.6));
      // mark some higher-tier special achievements hidden/secret
      const hidden =
        (base.category === "special" && t >= 2) || rand() < 0.08;
      const secret = base.category === "special" && t === 3 && rand() < 0.6;
      const claimed = unlocked && rand() < 0.6;

      list.push({
        id: `${base.name}-${tier}`.replace(/\s+/g, "_").toLowerCase(),
        name: `${base.name} ${ROMAN[t]}`,
        description: `${base.name} hedefine ulaş: ${target.toLocaleString("tr-TR")}`,
        category: base.category,
        tier,
        points: POINTS[t],
        rewardXp: REWARD_XP[t],
        icon: base.icon,
        unlocked,
        claimed,
        unlockedAt: unlocked ? SEED_UNLOCK_TS : null,
        progress: { current, target },
        hidden,
        secret,
        rarityPct: Math.max(0.3, BASE_RARITY[t] + (rand() - 0.5) * 4),
      });
    }
  }
  return list;
}

export const ACHIEVEMENTS: Achievement[] = buildAchievements();

export const INITIAL_PINNED = ACHIEVEMENTS.filter(
  (a) => a.unlocked && !a.hidden,
)
  .slice(0, 4)
  .map((a) => a.id);
