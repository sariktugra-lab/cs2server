import { create } from "zustand";

interface UiState {
  mobileNavOpen: boolean;
  commandOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;
  toggleMobileNav: () => void;
  setCommandOpen: (open: boolean) => void;
}

/**
 * Ephemeral global UI state (overlays, menus). Not persisted by design.
 */
export const useUiStore = create<UiState>((set) => ({
  mobileNavOpen: false,
  commandOpen: false,
  setMobileNavOpen: (mobileNavOpen) => set({ mobileNavOpen }),
  toggleMobileNav: () => set((s) => ({ mobileNavOpen: !s.mobileNavOpen })),
  setCommandOpen: (commandOpen) => set({ commandOpen }),
}));
