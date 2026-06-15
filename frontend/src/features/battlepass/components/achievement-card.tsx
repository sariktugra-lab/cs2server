"use client";

import { motion } from "framer-motion";
import { EyeOff, Lock, Pin, Sparkles, Star, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { staggerItem } from "@/features/home/motion";
import { CATEGORY_LABELS, getIcon, TIER_META } from "../constants";
import type { Achievement } from "../types";

interface AchievementCardProps {
  achievement: Achievement;
  pinned: boolean;
  onClaim: (id: string) => void;
  onPin: (id: string) => void;
}

export function AchievementCard({
  achievement: a,
  pinned,
  onClaim,
  onPin,
}: AchievementCardProps) {
  const tier = TIER_META[a.tier];
  const masked = !a.unlocked && (a.hidden || a.secret);
  const Icon = masked ? (a.secret ? EyeOff : Lock) : getIcon(a.icon);
  const pct = Math.min(100, Math.round((a.progress.current / a.progress.target) * 100));

  return (
    <motion.div
      variants={staggerItem}
      className={cn(
        "glass-card relative flex gap-3.5 p-4 transition",
        a.unlocked ? "glass-hover" : "opacity-90",
        a.unlocked && !a.claimed && tier.ring,
        a.unlocked && !a.claimed && "ring-1",
      )}
    >
      {/* Tier glyph */}
      <div
        className={cn(
          "grid size-14 shrink-0 place-items-center rounded-xl bg-gradient-to-br ring-1",
          a.unlocked ? tier.gradient : "from-muted to-secondary",
          a.unlocked ? "ring-white/10" : "ring-border",
        )}
      >
        <Icon className={cn("size-7", a.unlocked ? "text-white drop-shadow" : "text-muted-foreground/60")} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate font-semibold">
              {masked ? (a.secret ? "Gizli Başarım" : "??? Başarım") : a.name}
            </p>
            <p className="flex items-center gap-1.5 text-[11px]">
              <span className={cn("font-semibold uppercase tracking-wider", tier.text)}>
                {tier.label}
              </span>
              <span className="text-muted-foreground">· {CATEGORY_LABELS[a.category]}</span>
            </p>
          </div>
          {a.unlocked && (
            <button
              onClick={() => onPin(a.id)}
              aria-label="Vitrine sabitle"
              className={cn(
                "shrink-0 transition-colors",
                pinned ? "text-primary" : "text-muted-foreground/50 hover:text-foreground",
              )}
            >
              <Pin className={cn("size-4", pinned && "fill-current")} />
            </button>
          )}
        </div>

        <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
          {masked
            ? a.secret
              ? "Bu başarımın koşulları gizli."
              : "Açmak için keşfet."
            : a.description}
        </p>

        {/* Progress / claim */}
        {a.unlocked ? (
          <div className="mt-2.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1 text-primary">
                <Zap className="size-3" /> +{a.rewardXp}
              </span>
              <span className="inline-flex items-center gap-1">
                <Star className="size-3 text-amber-400" /> {a.points}
              </span>
            </span>
            {a.claimed ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-success">
                <Sparkles className="size-3.5" /> Tamamlandı
              </span>
            ) : (
              <Button size="xs" onClick={() => onClaim(a.id)}>
                Ödül Al
              </Button>
            )}
          </div>
        ) : masked ? (
          <p className="mt-2.5 text-[11px] font-medium text-muted-foreground/70">
            {a.secret ? "🔒 Gizli" : "Kilitli"}
          </p>
        ) : (
          <div className="mt-2.5 space-y-1">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-primary/60" style={{ width: `${pct}%` }} />
            </div>
            <p className="font-mono text-[10px] text-muted-foreground">
              {a.progress.current.toLocaleString("tr-TR")}/
              {a.progress.target.toLocaleString("tr-TR")} · oyuncuların %{a.rarityPct.toFixed(1)}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
