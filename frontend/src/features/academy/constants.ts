import {
  BookOpen,
  Cloud,
  Crosshair,
  FileText,
  Map as MapIcon,
  MapPin,
  PlayCircle,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type {
  AcademyContent,
  CategoryId,
  ContentBlock,
  ContentType,
  Level,
} from "./types";

export interface TypeMeta {
  id: ContentType;
  label: string;
  icon: LucideIcon;
  accent: string;
  gradient: string;
}

export const CONTENT_TYPES: TypeMeta[] = [
  { id: "guide", label: "Rehber", icon: BookOpen, accent: "text-primary", gradient: "from-amber-500 to-orange-600" },
  { id: "video", label: "Video", icon: PlayCircle, accent: "text-rose-400", gradient: "from-rose-500 to-red-600" },
  { id: "article", label: "Makale", icon: FileText, accent: "text-sky-400", gradient: "from-sky-500 to-indigo-600" },
  { id: "map-analysis", label: "Harita Analizi", icon: MapIcon, accent: "text-emerald-400", gradient: "from-emerald-500 to-teal-600" },
  { id: "smoke", label: "Smoke Rehberi", icon: Cloud, accent: "text-slate-300", gradient: "from-slate-400 to-slate-600" },
  { id: "flash", label: "Flash Rehberi", icon: Zap, accent: "text-yellow-400", gradient: "from-yellow-400 to-amber-600" },
  { id: "aim", label: "Aim Eğitimi", icon: Crosshair, accent: "text-fuchsia-400", gradient: "from-fuchsia-500 to-purple-600" },
  { id: "position", label: "Pozisyon Rehberi", icon: MapPin, accent: "text-cyan-400", gradient: "from-cyan-500 to-blue-600" },
];

export const getType = (id: ContentType): TypeMeta =>
  CONTENT_TYPES.find((t) => t.id === id) ?? CONTENT_TYPES[0];

export interface CategoryMeta {
  id: CategoryId;
  label: string;
}

export const CATEGORIES: CategoryMeta[] = [
  { id: "general", label: "Genel" },
  { id: "mirage", label: "Mirage" },
  { id: "dust2", label: "Dust2" },
  { id: "inferno", label: "Inferno" },
  { id: "nuke", label: "Nuke" },
  { id: "ancient", label: "Ancient" },
  { id: "anubis", label: "Anubis" },
];

export const getCategory = (id: CategoryId): CategoryMeta =>
  CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];

export const LEVELS: { id: Level; label: string; tone: string }[] = [
  { id: "beginner", label: "Başlangıç", tone: "text-emerald-400 ring-emerald-400/30" },
  { id: "intermediate", label: "Orta", tone: "text-sky-400 ring-sky-400/30" },
  { id: "advanced", label: "İleri", tone: "text-amber-400 ring-amber-400/30" },
  { id: "pro", label: "Pro", tone: "text-rose-400 ring-rose-400/30" },
];

export const getLevel = (id: Level) =>
  LEVELS.find((l) => l.id === id) ?? LEVELS[0];

export const WORDS_PER_MINUTE = 200;

/** Estimated reading/watch time in minutes. */
export function readingTime(content: Pick<AcademyContent, "type" | "body" | "durationMin">): number {
  if (content.type === "video" && content.durationMin) return content.durationMin;
  const words = content.body.reduce(
    (sum, b) => sum + b.text.trim().split(/\s+/).filter(Boolean).length,
    0,
  );
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

export const wordCount = (blocks: ContentBlock[]) =>
  blocks.reduce((s, b) => s + b.text.trim().split(/\s+/).filter(Boolean).length, 0);
