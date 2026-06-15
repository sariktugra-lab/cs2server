import {
  Award,
  Crosshair,
  Crown,
  Flame,
  Gem,
  Heart,
  Layers,
  Medal,
  Quote,
  Shield,
  Star,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import type {
  AchievementPreset,
  BackgroundPreset,
  BadgePreset,
  CollectionItem,
  DesignConfig,
  FontPreset,
  SectionId,
  SectionMeta,
} from "./types";

// Reuse the existing profile customization presets.
export {
  BANNERS,
  FRAMES,
  ACCENTS,
  getBanner,
  getFrame,
  getAccent,
} from "@/features/profile/customization";

export const BACKGROUNDS: BackgroundPreset[] = [
  { id: "none", name: "Sade", className: "bg-card" },
  { id: "grid", name: "Izgara", className: "bg-card bg-grid" },
  { id: "aurora", name: "Aurora", className: "bg-gradient-to-br from-card via-card to-primary/10" },
  { id: "abyss", name: "Abyss", className: "bg-gradient-to-br from-card via-card to-sky-900/30" },
  { id: "ember", name: "Ember", className: "bg-gradient-to-br from-card via-card to-rose-900/25" },
  { id: "toxic", name: "Toxic", className: "bg-gradient-to-br from-card via-card to-emerald-900/25" },
];

export const FONTS: FontPreset[] = [
  { id: "sans", name: "Sans", value: "var(--font-sans)", sample: "Aa" },
  { id: "mono", name: "Mono", value: "var(--font-mono)", sample: "Aa" },
  { id: "serif", name: "Serif", value: "Georgia, 'Times New Roman', serif", sample: "Aa" },
  { id: "round", name: "Yumuşak", value: "'Trebuchet MS', 'Segoe UI', system-ui, sans-serif", sample: "Aa" },
];

export const getBackground = (id: string) =>
  BACKGROUNDS.find((b) => b.id === id) ?? BACKGROUNDS[0];
export const getFont = (id: string) => FONTS.find((f) => f.id === id) ?? FONTS[0];

export const SECTIONS: SectionMeta[] = [
  { id: "slogan", label: "Slogan", icon: Quote },
  { id: "stats", label: "İstatistikler", icon: Target },
  { id: "badges", label: "Rozetler", icon: Medal },
  { id: "achievements", label: "Achievement Vitrini", icon: Award },
  { id: "collection", label: "Koleksiyon Vitrini", icon: Layers },
  { id: "favorites", label: "Favoriler", icon: Heart },
];

export const getSection = (id: SectionId) =>
  SECTIONS.find((s) => s.id === id) ?? SECTIONS[0];

export const BADGES: BadgePreset[] = [
  { id: "season-finalist", name: "Sezon Finalisti", icon: Crown, tone: "text-amber-400 ring-amber-400/30" },
  { id: "clutch-master", name: "Clutch Master", icon: Flame, tone: "text-rose-400 ring-rose-400/30" },
  { id: "sharpshooter", name: "Sharpshooter", icon: Crosshair, tone: "text-sky-400 ring-sky-400/30" },
  { id: "veteran", name: "Veteran", icon: Shield, tone: "text-emerald-400 ring-emerald-400/30" },
  { id: "mvp", name: "MVP Makinesi", icon: Star, tone: "text-fuchsia-400 ring-fuchsia-400/30" },
  { id: "early", name: "Early Adopter", icon: Zap, tone: "text-primary ring-primary/30" },
  { id: "champion", name: "Şampiyon", icon: Trophy, tone: "text-amber-300 ring-amber-300/30" },
  { id: "collector", name: "Koleksiyoncu", icon: Gem, tone: "text-cyan-400 ring-cyan-400/30" },
];

export const ACHIEVEMENTS: AchievementPreset[] = [
  { id: "headhunter", name: "Headhunter", icon: Target, tier: "gold" },
  { id: "awp-god", name: "AWP God", icon: Crosshair, tier: "diamond" },
  { id: "ace-hunter", name: "Ace Avcısı", icon: Trophy, tier: "gold" },
  { id: "bomb-expert", name: "Bomba Uzmanı", icon: Medal, tier: "silver" },
  { id: "untouchable", name: "Untouchable", icon: Shield, tier: "diamond" },
  { id: "marathon", name: "Maraton", icon: Zap, tier: "bronze" },
  { id: "first-blood", name: "First Blood", icon: Flame, tier: "bronze" },
  { id: "collector-ach", name: "Koleksiyoncu", icon: Gem, tier: "silver" },
];

export const COLLECTION: CollectionItem[] = [
  { id: "dragon-lore", name: "Dragon Lore", weapon: "AWP", rarity: "legendary", preview: "from-amber-400 to-orange-600" },
  { id: "karambit-fade", name: "Fade", weapon: "★ Karambit", rarity: "legendary", preview: "from-fuchsia-400 to-purple-600" },
  { id: "hyper-beast", name: "Hyper Beast", weapon: "M4A1-S", rarity: "epic", preview: "from-rose-500 to-red-700" },
  { id: "asiimov", name: "Asiimov", weapon: "AWP", rarity: "epic", preview: "from-orange-400 to-amber-600" },
  { id: "redline", name: "Redline", weapon: "AK-47", rarity: "rare", preview: "from-rose-400 to-red-600" },
  { id: "neo-noir", name: "Neo-Noir", weapon: "USP-S", rarity: "rare", preview: "from-violet-400 to-purple-600" },
  { id: "water-elemental", name: "Water Elemental", weapon: "Glock-18", rarity: "rare", preview: "from-sky-400 to-blue-600" },
  { id: "pandora", name: "Pandora's Box", weapon: "★ Gloves", rarity: "legendary", preview: "from-cyan-400 to-teal-600" },
];

export const WEAPONS = [
  "AK-47", "M4A1-S", "AWP", "Desert Eagle", "USP-S", "Glock-18",
  "★ Karambit", "★ Butterfly", "FAMAS", "Galil AR", "SSG 08", "MP9",
];

export const MAPS = [
  "de_mirage", "de_dust2", "de_inferno", "de_nuke", "de_ancient",
  "de_anubis", "de_vertigo", "de_overpass", "de_train",
];

export const MAX_SHOWCASE_ACH = 6;
export const MAX_SHOWCASE_COLL = 6;
export const MAX_FAV_WEAPONS = 3;
export const MAX_FAV_MAPS = 3;

/** Mock player the design is previewed against. */
export const PREVIEW_PLAYER = {
  displayName: "NoScope Ninja",
  username: "noscope_ninja",
  title: "Global Elite",
  level: 87,
  kd: 1.84,
  hsPct: 62,
  winRate: 68,
  matches: 1934,
};

export const DEFAULT_DESIGN: DesignConfig = {
  bannerId: "tactical",
  backgroundId: "grid",
  frameId: "gold",
  accentId: "amber",
  fontId: "sans",
  slogan: "Clutch or kick. Sezon 1 finalisti.",
  sectionOrder: ["slogan", "stats", "badges", "achievements", "collection", "favorites"],
  badgeOrder: ["season-finalist", "clutch-master", "sharpshooter", "veteran", "mvp", "early"],
  showcaseAchievements: ["awp-god", "headhunter", "untouchable", "ace-hunter"],
  showcaseCollection: ["dragon-lore", "karambit-fade", "hyper-beast", "asiimov"],
  favoriteWeapons: ["AWP", "AK-47", "Desert Eagle"],
  favoriteMaps: ["de_mirage", "de_inferno", "de_ancient"],
};
