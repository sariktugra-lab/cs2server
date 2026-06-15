import { create } from "zustand";
import { useEconomyStore } from "@/features/economy";
import { levelInfo, MAX_LEVEL, PREMIUM_PRICE, XP_PER_LEVEL } from "./constants";
import {
  ACHIEVEMENTS,
  INITIAL_CLAIMED_FREE,
  INITIAL_CLAIMED_PREMIUM,
  INITIAL_PINNED,
  INITIAL_XP,
  LEVELS,
  MISSIONS,
} from "./data";
import type {
  Achievement,
  ActionResult,
  Mission,
  Reward,
  Track,
} from "./types";

interface ClaimResult extends ActionResult {
  reward?: Reward;
}

interface BattlePassState {
  totalXp: number;
  premium: boolean;
  claimedFree: number[];
  claimedPremium: number[];
  missions: Mission[];
  achievements: Achievement[];
  pinned: string[];

  // selectors
  level: () => number;

  // actions
  buyPremium: () => ActionResult;
  claimLevel: (level: number, track: Track) => ClaimResult;
  claimMission: (id: string) => ActionResult;
  claimAllMissions: () => ActionResult;
  claimAchievement: (id: string) => ActionResult;
  togglePin: (id: string) => void;
}

const MAX_XP = MAX_LEVEL * XP_PER_LEVEL;

export const useBattlePassStore = create<BattlePassState>((set, get) => {
  function addXp(amount: number) {
    set({ totalXp: Math.min(MAX_XP, get().totalXp + amount) });
  }

  /** Apply a reward's coin/xp side-effects; cosmetics are display-only. */
  function applyReward(reward: Reward) {
    if (reward.type === "coin" && reward.amount) {
      useEconomyStore.getState().earn(reward.amount, `Battle Pass: ${reward.label}`);
    } else if (reward.type === "xp" && reward.amount) {
      addXp(reward.amount);
    }
  }

  return {
    totalXp: INITIAL_XP,
    premium: false,
    claimedFree: INITIAL_CLAIMED_FREE,
    claimedPremium: INITIAL_CLAIMED_PREMIUM,
    missions: MISSIONS,
    achievements: ACHIEVEMENTS,
    pinned: INITIAL_PINNED,

    level: () => levelInfo(get().totalXp).level,

    buyPremium: () => {
      if (get().premium) return { ok: false, message: "Premium zaten aktif." };
      const res = useEconomyStore
        .getState()
        .spend(PREMIUM_PRICE, "Premium Battle Pass");
      if (!res.ok) return res;
      set({ premium: true });
      return { ok: true, message: "Premium Battle Pass aktif edildi!" };
    },

    claimLevel: (level, track) => {
      const lvl = LEVELS.find((l) => l.level === level);
      if (!lvl) return { ok: false, message: "Seviye bulunamadı." };
      if (level > get().level()) {
        return { ok: false, message: "Bu seviyeye henüz ulaşmadın." };
      }
      if (track === "premium" && !get().premium) {
        return { ok: false, message: "Premium Pass gerekli." };
      }
      const reward = track === "premium" ? lvl.premium : lvl.free;
      if (!reward) return { ok: false, message: "Bu seviyede ödül yok." };

      const claimedList = track === "premium" ? "claimedPremium" : "claimedFree";
      const claimed = get()[claimedList];
      if (claimed.includes(level)) {
        return { ok: false, message: "Bu ödül zaten alındı." };
      }
      set({ [claimedList]: [...claimed, level] } as Partial<BattlePassState>);
      applyReward(reward);
      return { ok: true, message: `${reward.label} alındı!`, reward };
    },

    claimMission: (id) => {
      const mission = get().missions.find((m) => m.id === id);
      if (!mission) return { ok: false, message: "Görev bulunamadı." };
      if (mission.claimed) return { ok: false, message: "Görev zaten alındı." };
      if (mission.progress < mission.target) {
        return { ok: false, message: "Görev henüz tamamlanmadı." };
      }
      set({
        missions: get().missions.map((m) =>
          m.id === id ? { ...m, claimed: true } : m,
        ),
      });
      addXp(mission.xp);
      if (mission.coins > 0) {
        useEconomyStore
          .getState()
          .earn(mission.coins, `Görev ödülü: ${mission.title}`);
      }
      return { ok: true, message: `+${mission.xp} XP, +${mission.coins} coin!` };
    },

    claimAllMissions: () => {
      const completable = get().missions.filter(
        (m) => !m.claimed && m.progress >= m.target,
      );
      if (completable.length === 0) {
        return { ok: false, message: "Alınacak tamamlanmış görev yok." };
      }
      let xp = 0;
      let coins = 0;
      for (const m of completable) {
        xp += m.xp;
        coins += m.coins;
      }
      set({
        missions: get().missions.map((m) =>
          !m.claimed && m.progress >= m.target ? { ...m, claimed: true } : m,
        ),
      });
      addXp(xp);
      if (coins > 0) useEconomyStore.getState().earn(coins, "Toplu görev ödülü");
      return { ok: true, message: `${completable.length} görev: +${xp} XP, +${coins} coin!` };
    },

    claimAchievement: (id) => {
      const ach = get().achievements.find((a) => a.id === id);
      if (!ach) return { ok: false, message: "Başarım bulunamadı." };
      if (!ach.unlocked) return { ok: false, message: "Bu başarım açılmadı." };
      if (ach.claimed) return { ok: false, message: "Ödül zaten alındı." };
      set({
        achievements: get().achievements.map((a) =>
          a.id === id ? { ...a, claimed: true } : a,
        ),
      });
      addXp(ach.rewardXp);
      return { ok: true, message: `${ach.name}: +${ach.rewardXp} XP!` };
    },

    togglePin: (id) => {
      const ach = get().achievements.find((a) => a.id === id);
      if (!ach || !ach.unlocked) return;
      const pinned = get().pinned;
      if (pinned.includes(id)) {
        set({ pinned: pinned.filter((p) => p !== id) });
      } else if (pinned.length < 4) {
        set({ pinned: [...pinned, id] });
      }
    },
  };
});
