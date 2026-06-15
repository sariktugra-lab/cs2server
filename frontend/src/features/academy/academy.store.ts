import { useMemo } from "react";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { SEED_COMMENTS, SEED_CONTENT } from "./data";
import type {
  AcademyComment,
  AcademyContent,
  ActionResult,
} from "./types";

let seq = 1;
const uid = (p: string) => `${p}_${Date.now().toString(36)}_${seq++}`;

interface AcademyState {
  favorites: string[];
  progress: Record<string, number>; // contentId -> 0..100
  comments: AcademyComment[];
  customContent: AcademyContent[];
  overrides: Record<string, Partial<AcademyContent>>;
  hydrated: boolean;

  toggleFavorite: (id: string) => void;
  bumpProgress: (id: string, pct: number) => void;
  markComplete: (id: string) => void;
  resetProgress: (id: string) => void;
  addComment: (contentId: string, body: string) => ActionResult;

  // admin
  addContent: (data: Omit<AcademyContent, "id" | "createdAt" | "custom" | "views">) => ActionResult;
  togglePublish: (id: string) => void;
  deleteContent: (id: string) => ActionResult;

  setHydrated: () => void;
}

export const useAcademyStore = create<AcademyState>()(
  persist(
    (set, get) => ({
      favorites: [],
      progress: {},
      comments: SEED_COMMENTS,
      customContent: [],
      overrides: {},
      hydrated: false,

      toggleFavorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id)
            ? s.favorites.filter((x) => x !== id)
            : [id, ...s.favorites],
        })),

      bumpProgress: (id, pct) =>
        set((s) => ({
          progress: {
            ...s.progress,
            [id]: Math.min(100, Math.max(s.progress[id] ?? 0, Math.round(pct))),
          },
        })),

      markComplete: (id) =>
        set((s) => ({ progress: { ...s.progress, [id]: 100 } })),

      resetProgress: (id) =>
        set((s) => {
          const next = { ...s.progress };
          delete next[id];
          return { progress: next };
        }),

      addComment: (contentId, body) => {
        const text = body.trim();
        if (text.length < 2) return { ok: false, message: "Yorum çok kısa." };
        const comment: AcademyComment = {
          id: uid("c"),
          contentId,
          author: "Sen",
          avatarColor: "from-primary to-chart-2",
          body: text.slice(0, 500),
          createdAt: Date.now(),
        };
        set((s) => ({ comments: [comment, ...s.comments] }));
        return { ok: true, message: "Yorum eklendi." };
      },

      // --- Admin -----------------------------------------------------------
      addContent: (data) => {
        if (!data.title.trim()) return { ok: false, message: "Başlık gerekli." };
        const content: AcademyContent = {
          ...data,
          id: uid("ac"),
          slug:
            data.slug?.trim() ||
            data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") ||
            uid("slug"),
          views: 0,
          createdAt: Date.now(),
          custom: true,
        };
        set((s) => ({ customContent: [content, ...s.customContent] }));
        return { ok: true, message: `"${content.title}" eklendi.` };
      },

      togglePublish: (id) =>
        set((s) => {
          // custom content lives in customContent; seed content via overrides
          const custom = s.customContent.find((c) => c.id === id);
          if (custom) {
            return {
              customContent: s.customContent.map((c) =>
                c.id === id ? { ...c, published: !c.published } : c,
              ),
            };
          }
          const seed = SEED_CONTENT.find((c) => c.id === id);
          const currentlyPublished = s.overrides[id]?.published ?? seed?.published ?? true;
          return {
            overrides: { ...s.overrides, [id]: { ...s.overrides[id], published: !currentlyPublished } },
          };
        }),

      deleteContent: (id) => {
        const isCustom = get().customContent.some((c) => c.id === id);
        if (!isCustom) {
          // seed content can only be unpublished
          set((s) => ({
            overrides: { ...s.overrides, [id]: { ...s.overrides[id], published: false } },
          }));
          return { ok: true, message: "Seed içerik gizlendi (yayından kaldırıldı)." };
        }
        set((s) => ({ customContent: s.customContent.filter((c) => c.id !== id) }));
        return { ok: true, message: "İçerik silindi." };
      },

      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: "apex.academy",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        favorites: s.favorites,
        progress: s.progress,
        comments: s.comments,
        customContent: s.customContent,
        overrides: s.overrides,
      }),
      onRehydrateStorage: () => (state) => state?.setHydrated(),
    },
  ),
);

/** Merged, reactive content library (custom + seed with admin overrides). */
export function useAcademyLibrary(): AcademyContent[] {
  const custom = useAcademyStore((s) => s.customContent);
  const overrides = useAcademyStore((s) => s.overrides);
  return useMemo(
    () => [
      ...custom,
      ...SEED_CONTENT.map((c) => ({ ...c, ...(overrides[c.id] ?? {}) })),
    ],
    [custom, overrides],
  );
}
