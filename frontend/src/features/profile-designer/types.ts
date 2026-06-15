import type { LucideIcon } from "lucide-react";

export type SectionId =
  | "slogan"
  | "stats"
  | "badges"
  | "achievements"
  | "collection"
  | "favorites";

export interface SectionMeta {
  id: SectionId;
  label: string;
  icon: LucideIcon;
}

export interface BackgroundPreset {
  id: string;
  name: string;
  className: string; // applied to the card surface
}

export interface FontPreset {
  id: string;
  name: string;
  /** CSS font-family value (uses already-loaded fonts / system stacks). */
  value: string;
  sample: string;
}

export interface BadgePreset {
  id: string;
  name: string;
  icon: LucideIcon;
  tone: string;
}

export interface AchievementPreset {
  id: string;
  name: string;
  icon: LucideIcon;
  tier: "bronze" | "silver" | "gold" | "diamond";
}

export interface CollectionItem {
  id: string;
  name: string;
  weapon: string;
  rarity: "rare" | "epic" | "legendary";
  preview: string; // gradient classes
}

export interface DesignConfig {
  bannerId: string;
  backgroundId: string;
  frameId: string;
  accentId: string;
  fontId: string;
  slogan: string;
  sectionOrder: SectionId[];
  badgeOrder: string[];
  showcaseAchievements: string[];
  showcaseCollection: string[];
  favoriteWeapons: string[];
  favoriteMaps: string[];
}

export type SaveStatus = "idle" | "saving" | "saved";
