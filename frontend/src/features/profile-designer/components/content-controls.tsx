"use client";

import { cn } from "@/lib/utils";
import { useDesignerStore } from "../designer.store";
import {
  ACHIEVEMENTS,
  COLLECTION,
  MAPS,
  MAX_FAV_MAPS,
  MAX_FAV_WEAPONS,
  MAX_SHOWCASE_ACH,
  MAX_SHOWCASE_COLL,
  WEAPONS,
} from "../presets";
import { ControlSection, SelectChip } from "./control-primitives";

const tierColor: Record<string, string> = {
  bronze: "from-orange-400 to-amber-700",
  silver: "from-slate-200 to-slate-500",
  gold: "from-amber-300 to-yellow-600",
  diamond: "from-cyan-300 to-sky-500",
};

export function ContentControls() {
  const d = useDesignerStore();

  return (
    <div className="space-y-6">
      <ControlSection title="Kişisel Slogan" hint={`${d.slogan.length}/120`}>
        <textarea
          value={d.slogan}
          onChange={(e) => d.setSlogan(e.target.value)}
          rows={2}
          maxLength={120}
          placeholder="Kendini bir cümlede anlat..."
          className="w-full resize-none rounded-lg bg-background/40 p-3 text-sm ring-1 ring-border outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
        />
      </ControlSection>

      <ControlSection
        title="Favori Silahlar"
        hint={`${d.favoriteWeapons.length}/${MAX_FAV_WEAPONS}`}
      >
        <div className="flex flex-wrap gap-2">
          {WEAPONS.map((w) => (
            <SelectChip
              key={w}
              selected={d.favoriteWeapons.includes(w)}
              onClick={() => d.toggleItem("favoriteWeapons", w, MAX_FAV_WEAPONS)}
            >
              {w}
            </SelectChip>
          ))}
        </div>
      </ControlSection>

      <ControlSection
        title="Favori Haritalar"
        hint={`${d.favoriteMaps.length}/${MAX_FAV_MAPS}`}
      >
        <div className="flex flex-wrap gap-2">
          {MAPS.map((m) => (
            <SelectChip
              key={m}
              selected={d.favoriteMaps.includes(m)}
              onClick={() => d.toggleItem("favoriteMaps", m, MAX_FAV_MAPS)}
              className="font-mono"
            >
              {m}
            </SelectChip>
          ))}
        </div>
      </ControlSection>

      <ControlSection
        title="Achievement Vitrini"
        hint={`${d.showcaseAchievements.length}/${MAX_SHOWCASE_ACH}`}
      >
        <div className="grid grid-cols-4 gap-2">
          {ACHIEVEMENTS.map((a) => {
            const Icon = a.icon;
            const selected = d.showcaseAchievements.includes(a.id);
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => d.toggleItem("showcaseAchievements", a.id, MAX_SHOWCASE_ACH)}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-xl p-2 ring-1 transition",
                  selected ? "bg-primary/10 ring-primary/40" : "ring-border hover:ring-foreground/20",
                )}
                title={a.name}
              >
                <span className={cn("grid size-9 place-items-center rounded-lg bg-gradient-to-br text-white", tierColor[a.tier])}>
                  <Icon className="size-4" />
                </span>
                <span className="line-clamp-1 text-center text-[10px] text-muted-foreground">
                  {a.name}
                </span>
              </button>
            );
          })}
        </div>
      </ControlSection>

      <ControlSection
        title="Koleksiyon Vitrini"
        hint={`${d.showcaseCollection.length}/${MAX_SHOWCASE_COLL}`}
      >
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {COLLECTION.map((c) => {
            const selected = d.showcaseCollection.includes(c.id);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => d.toggleItem("showcaseCollection", c.id, MAX_SHOWCASE_COLL)}
                className={cn(
                  "relative overflow-hidden rounded-xl bg-gradient-to-br p-2 text-left ring-2 transition",
                  c.preview,
                  selected ? "ring-primary" : "ring-transparent hover:ring-white/30",
                )}
                title={`${c.weapon} | ${c.name}`}
              >
                <div className="absolute inset-0 bg-grid opacity-25" />
                <p className="relative font-mono text-[9px] font-bold text-white/90">{c.weapon}</p>
                <p className="relative truncate text-[11px] font-semibold text-white">{c.name}</p>
              </button>
            );
          })}
        </div>
      </ControlSection>
    </div>
  );
}
