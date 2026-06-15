import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { DEFAULT_DESIGN } from "./presets";
import type { DesignConfig, SectionId } from "./types";

type ArrayKey =
  | "showcaseAchievements"
  | "showcaseCollection"
  | "favoriteWeapons"
  | "favoriteMaps";

interface DesignerState extends DesignConfig {
  hydrated: boolean;
  // actions
  setOption: (patch: Partial<DesignConfig>) => void;
  setSlogan: (slogan: string) => void;
  setSectionOrder: (order: SectionId[]) => void;
  setBadgeOrder: (order: string[]) => void;
  toggleItem: (key: ArrayKey, id: string, max: number) => void;
  reset: () => void;
  setHydrated: () => void;
}

/**
 * Profile design state. Persisted to localStorage so every tweak is saved
 * automatically and survives reloads. `hydrated` gates the preview to avoid
 * SSR/CSR mismatches before the saved design is restored.
 */
export const useDesignerStore = create<DesignerState>()(
  persist(
    (set, get) => ({
      ...DEFAULT_DESIGN,
      hydrated: false,

      setOption: (patch) => set(patch),
      setSlogan: (slogan) => set({ slogan: slogan.slice(0, 120) }),
      setSectionOrder: (sectionOrder) => set({ sectionOrder }),
      setBadgeOrder: (badgeOrder) => set({ badgeOrder }),

      toggleItem: (key, id, max) => {
        const current = get()[key];
        let next: string[];
        if (current.includes(id)) {
          next = current.filter((x) => x !== id);
        } else if (current.length >= max) {
          next = [...current.slice(1), id];
        } else {
          next = [...current, id];
        }
        set({ [key]: next } as Partial<DesignerState>);
      },

      reset: () => set({ ...DEFAULT_DESIGN }),
      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: "apex.profile-designer",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        bannerId: s.bannerId,
        backgroundId: s.backgroundId,
        frameId: s.frameId,
        accentId: s.accentId,
        fontId: s.fontId,
        slogan: s.slogan,
        sectionOrder: s.sectionOrder,
        badgeOrder: s.badgeOrder,
        showcaseAchievements: s.showcaseAchievements,
        showcaseCollection: s.showcaseCollection,
        favoriteWeapons: s.favoriteWeapons,
        favoriteMaps: s.favoriteMaps,
      }),
      onRehydrateStorage: () => (state) => state?.setHydrated(),
    },
  ),
);
