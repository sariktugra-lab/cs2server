"use client";

import { type CSSProperties, type ReactNode } from "react";
import { motion } from "framer-motion";
import { BadgeCheck, Crosshair, Heart, Map as MapIcon, Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDesignerStore } from "../designer.store";
import {
  ACHIEVEMENTS,
  BADGES,
  COLLECTION,
  getAccent,
  getBackground,
  getBanner,
  getFont,
  getFrame,
  PREVIEW_PLAYER,
} from "../presets";
import type { SectionId } from "../types";

const tierColor: Record<string, string> = {
  bronze: "from-orange-400 to-amber-700",
  silver: "from-slate-200 to-slate-500",
  gold: "from-amber-300 to-yellow-600",
  diamond: "from-cyan-300 to-sky-500",
};

export function PreviewCard() {
  const d = useDesignerStore();
  const banner = getBanner(d.bannerId);
  const frame = getFrame(d.frameId);
  const bg = getBackground(d.backgroundId);
  const font = getFont(d.fontId);
  const initials = PREVIEW_PLAYER.displayName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const style = {
    "--primary": getAccent(d.accentId).primary,
    "--ring": getAccent(d.accentId).primary,
    fontFamily: font.value,
  } as CSSProperties;

  return (
    <motion.div
      layout
      style={style}
      className={cn(
        "mx-auto w-full max-w-md overflow-hidden rounded-2xl ring-1 ring-border shadow-2xl",
        bg.className,
      )}
    >
      {/* Banner + avatar */}
      <div className={cn("relative h-24", banner.className)}>
        <div className="absolute inset-0 bg-grid opacity-30" />
      </div>
      <div className="px-5 pb-5">
        <div className="-mt-9 flex items-end gap-3">
          <div
            className={cn(
              "grid size-[72px] place-items-center rounded-2xl bg-gradient-to-br from-primary/40 to-chart-2/30 text-xl font-black text-white",
              frame.ring,
            )}
          >
            {initials}
          </div>
          <div className="mb-1 min-w-0">
            <p className="flex items-center gap-1 truncate text-lg font-black">
              {PREVIEW_PLAYER.displayName}
              <BadgeCheck className="size-4 shrink-0 text-primary" />
            </p>
            <p className="truncate text-xs text-muted-foreground">
              @{PREVIEW_PLAYER.username}
            </p>
          </div>
          <span className="mb-1 ml-auto grid size-9 shrink-0 place-items-center rounded-lg bg-primary text-xs font-black text-primary-foreground">
            {PREVIEW_PLAYER.level}
          </span>
        </div>

        <span className="mt-3 inline-block rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-primary ring-1 ring-primary/25">
          {PREVIEW_PLAYER.title}
        </span>

        {/* Sections in chosen order */}
        <div className="mt-4 space-y-4">
          {d.sectionOrder.map((id) => (
            <motion.div layout key={id}>
              <Section id={id} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function Section({ id }: { id: SectionId }) {
  const d = useDesignerStore();

  if (id === "slogan") {
    return d.slogan ? (
      <div className="flex items-start gap-2 rounded-xl bg-background/40 p-3 ring-1 ring-border">
        <Quote className="mt-0.5 size-4 shrink-0 text-primary" />
        <p className="text-sm italic text-muted-foreground">{d.slogan}</p>
      </div>
    ) : null;
  }

  if (id === "stats") {
    const stats = [
      { label: "K/D", value: PREVIEW_PLAYER.kd.toFixed(2) },
      { label: "HS%", value: `${PREVIEW_PLAYER.hsPct}` },
      { label: "Galibiyet", value: `${PREVIEW_PLAYER.winRate}%` },
      { label: "Maç", value: PREVIEW_PLAYER.matches.toLocaleString("tr-TR") },
    ];
    return (
      <Block title="İstatistikler">
        <div className="grid grid-cols-4 gap-2">
          {stats.map((s) => (
            <div key={s.label} className="rounded-lg bg-background/40 p-2 text-center ring-1 ring-border">
              <p className="font-mono text-sm font-black text-primary">{s.value}</p>
              <p className="text-[9px] uppercase tracking-wider text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </Block>
    );
  }

  if (id === "badges") {
    const badges = d.badgeOrder
      .map((bid) => BADGES.find((b) => b.id === bid))
      .filter((b): b is NonNullable<typeof b> => !!b);
    return (
      <Block title="Rozetler">
        <div className="flex flex-wrap gap-2">
          {badges.map((b) => {
            const Icon = b.icon;
            return (
              <span
                key={b.id}
                className={cn("grid size-9 place-items-center rounded-lg bg-background/50 ring-1", b.tone)}
                title={b.name}
              >
                <Icon className="size-4" />
              </span>
            );
          })}
        </div>
      </Block>
    );
  }

  if (id === "achievements") {
    const items = d.showcaseAchievements
      .map((aid) => ACHIEVEMENTS.find((a) => a.id === aid))
      .filter((a): a is NonNullable<typeof a> => !!a);
    return (
      <Block title="Achievement Vitrini">
        <div className="grid grid-cols-4 gap-2">
          {items.map((a) => {
            const Icon = a.icon;
            return (
              <div key={a.id} className="flex flex-col items-center gap-1">
                <span className={cn("grid size-10 place-items-center rounded-xl bg-gradient-to-br text-white ring-1 ring-white/10", tierColor[a.tier])}>
                  <Icon className="size-5" />
                </span>
                <span className="line-clamp-1 text-center text-[9px] text-muted-foreground">{a.name}</span>
              </div>
            );
          })}
        </div>
      </Block>
    );
  }

  if (id === "collection") {
    const items = d.showcaseCollection
      .map((cid) => COLLECTION.find((c) => c.id === cid))
      .filter((c): c is NonNullable<typeof c> => !!c);
    return (
      <Block title="Koleksiyon Vitrini">
        <div className="grid grid-cols-2 gap-2">
          {items.map((c) => (
            <div key={c.id} className={cn("relative overflow-hidden rounded-lg bg-gradient-to-br p-2 ring-1 ring-white/10", c.preview)}>
              <div className="absolute inset-0 bg-grid opacity-25" />
              <p className="relative font-mono text-[10px] font-bold text-white/90">{c.weapon}</p>
              <p className="relative truncate text-xs font-semibold text-white">{c.name}</p>
            </div>
          ))}
        </div>
      </Block>
    );
  }

  // favorites
  return (
    <Block title="Favoriler">
      <div className="space-y-2">
        <Chips icon={<Crosshair className="size-3" />} items={d.favoriteWeapons} />
        <Chips icon={<MapIcon className="size-3" />} items={d.favoriteMaps} mono />
      </div>
    </Block>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
        <Heart className="size-3 text-primary" />
        {title}
      </p>
      {children}
    </div>
  );
}

function Chips({
  icon,
  items,
  mono,
}: {
  icon: ReactNode;
  items: string[];
  mono?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-muted-foreground">{icon}</span>
      {items.map((it) => (
        <span
          key={it}
          className={cn("rounded-md bg-background/50 px-2 py-0.5 text-[11px] ring-1 ring-border", mono && "font-mono")}
        >
          {it}
        </span>
      ))}
    </div>
  );
}
