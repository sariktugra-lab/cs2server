/**
 * Profile customization presets — banners, avatar frames and accent themes.
 * Pure data so it can be shared between the dashboard and the customize dialog.
 */

export interface BannerPreset {
  id: string;
  name: string;
  className: string; // gradient applied to the banner surface
}

export interface FramePreset {
  id: string;
  name: string;
  /** Ring/glow classes wrapped around the avatar. */
  ring: string;
  premium?: boolean;
}

export interface AccentPreset {
  id: string;
  name: string;
  /** oklch value injected into `--primary` to retint the whole profile. */
  primary: string;
  swatch: string; // preview chip
}

export const BANNERS: BannerPreset[] = [
  { id: "tactical", name: "Tactical Amber", className: "bg-gradient-to-tr from-amber-600/40 via-orange-700/20 to-background" },
  { id: "abyss", name: "Abyss Blue", className: "bg-gradient-to-tr from-sky-600/40 via-indigo-700/25 to-background" },
  { id: "toxic", name: "Toxic Green", className: "bg-gradient-to-tr from-emerald-600/40 via-teal-700/25 to-background" },
  { id: "nebula", name: "Nebula", className: "bg-gradient-to-tr from-fuchsia-600/40 via-purple-700/25 to-background" },
  { id: "inferno", name: "Inferno", className: "bg-gradient-to-tr from-rose-600/45 via-red-700/25 to-background" },
  { id: "carbon", name: "Carbon", className: "bg-gradient-to-tr from-slate-500/30 via-slate-700/20 to-background" },
];

export const FRAMES: FramePreset[] = [
  { id: "none", name: "Yok", ring: "ring-4 ring-background/60" },
  { id: "steel", name: "Steel", ring: "ring-4 ring-slate-300/70" },
  { id: "gold", name: "Gold", ring: "ring-4 ring-amber-400/80 shadow-[0_0_28px_-4px_oklch(0.8_0.16_85)]", premium: true },
  { id: "neon", name: "Neon", ring: "ring-4 ring-sky-400/80 shadow-[0_0_28px_-4px_oklch(0.7_0.18_230)]", premium: true },
  { id: "plasma", name: "Plasma", ring: "ring-4 ring-fuchsia-400/80 shadow-[0_0_28px_-4px_oklch(0.7_0.2_320)]", premium: true },
  { id: "legend", name: "Legend", ring: "ring-4 ring-primary shadow-[0_0_36px_-4px_var(--primary)]", premium: true },
];

export const ACCENTS: AccentPreset[] = [
  { id: "amber", name: "Amber", primary: "oklch(0.76 0.16 65)", swatch: "oklch(0.76 0.16 65)" },
  { id: "azure", name: "Azure", primary: "oklch(0.66 0.15 230)", swatch: "oklch(0.66 0.15 230)" },
  { id: "emerald", name: "Emerald", primary: "oklch(0.72 0.17 152)", swatch: "oklch(0.72 0.17 152)" },
  { id: "violet", name: "Violet", primary: "oklch(0.7 0.18 320)", swatch: "oklch(0.7 0.18 320)" },
  { id: "crimson", name: "Crimson", primary: "oklch(0.64 0.21 22)", swatch: "oklch(0.64 0.21 22)" },
];

export interface ProfileCustomization {
  bannerId: string;
  frameId: string;
  accentId: string;
}

export const DEFAULT_CUSTOMIZATION: ProfileCustomization = {
  bannerId: "tactical",
  frameId: "gold",
  accentId: "amber",
};

export const getBanner = (id: string) =>
  BANNERS.find((b) => b.id === id) ?? BANNERS[0];
export const getFrame = (id: string) =>
  FRAMES.find((f) => f.id === id) ?? FRAMES[0];
export const getAccent = (id: string) =>
  ACCENTS.find((a) => a.id === id) ?? ACCENTS[0];
