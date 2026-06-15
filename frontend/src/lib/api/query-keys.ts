/**
 * Centralized, hierarchical TanStack Query keys.
 * Keeping them here prevents key drift and makes cache invalidation explicit.
 */
export const queryKeys = {
  auth: {
    me: ["auth", "me"] as const,
  },
  servers: {
    all: ["servers"] as const,
    list: (filters?: unknown) =>
      ["servers", "list", filters ?? {}] as const,
    detail: (id: string) => ["servers", "detail", id] as const,
  },
  matches: {
    all: ["matches"] as const,
    list: (filters?: unknown) =>
      ["matches", "list", filters ?? {}] as const,
    detail: (id: string) => ["matches", "detail", id] as const,
  },
  leaderboard: {
    all: ["leaderboard"] as const,
    page: (page: number) => ["leaderboard", "page", page] as const,
  },
  economy: {
    all: ["economy"] as const,
    wallet: () => ["economy", "wallet"] as const,
    transactions: (params?: unknown) =>
      ["economy", "transactions", params ?? {}] as const,
  },
} as const;
