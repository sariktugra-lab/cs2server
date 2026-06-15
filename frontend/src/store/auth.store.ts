import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { User } from "@/types";
import { setAccessToken } from "@/lib/api/axios";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isHydrated: boolean;
  setUser: (user: User | null) => void;
  login: (user: User, token: string) => void;
  logout: () => void;
  setHydrated: () => void;
}

/**
 * Global auth state. Persisted to localStorage so the session survives reloads.
 * The access token itself is managed by the axios layer; here we keep the
 * user profile + auth flag for UI consumption.
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isHydrated: false,
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      login: (user, token) => {
        setAccessToken(token);
        set({ user, isAuthenticated: true });
      },
      logout: () => {
        setAccessToken(null);
        set({ user: null, isAuthenticated: false });
      },
      setHydrated: () => set({ isHydrated: true }),
    }),
    {
      name: "apex.auth",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ user: s.user, isAuthenticated: s.isAuthenticated }),
      onRehydrateStorage: () => (state) => state?.setHydrated(),
    },
  ),
);
