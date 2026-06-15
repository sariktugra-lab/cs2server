import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { RoleId } from "./rbac";

interface AdminState {
  role: RoleId;
  collapsed: boolean;
  hydrated: boolean;
  setRole: (role: RoleId) => void;
  toggleCollapsed: () => void;
  setHydrated: () => void;
}

/** Admin UI state. In production `role` comes from the authenticated session;
 *  here it is switchable to preview each role's RBAC-filtered view. */
export const useAdminStore = create<AdminState>()(
  persist(
    (set) => ({
      role: "super_admin",
      collapsed: false,
      hydrated: false,
      setRole: (role) => set({ role }),
      toggleCollapsed: () => set((s) => ({ collapsed: !s.collapsed })),
      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: "apex.admin",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ role: s.role, collapsed: s.collapsed }),
      onRehydrateStorage: () => (state) => state?.setHydrated(),
    },
  ),
);
