"use client";

import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { Crown, Gift, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useBattlePassStore } from "../battlepass.store";
import { levelInfo } from "../constants";
import { LEVELS } from "../data";
import { RewardTile, type TileState } from "./reward-tile";
import type { Track } from "../types";

export function LevelTrack() {
  const totalXp = useBattlePassStore((s) => s.totalXp);
  const premium = useBattlePassStore((s) => s.premium);
  const claimedFree = useBattlePassStore((s) => s.claimedFree);
  const claimedPremium = useBattlePassStore((s) => s.claimedPremium);
  const claimLevel = useBattlePassStore((s) => s.claimLevel);

  const currentLevel = levelInfo(totalXp).level;
  const scrollRef = useRef<HTMLDivElement>(null);
  const currentRef = useRef<HTMLDivElement>(null);

  // Scroll the current level into view on mount.
  useEffect(() => {
    currentRef.current?.scrollIntoView({
      inline: "center",
      block: "nearest",
      behavior: "smooth",
    });
  }, []);

  const tileState = (level: number, track: Track, hasReward: boolean): TileState => {
    if (!hasReward) return "empty";
    const claimed = track === "premium" ? claimedPremium : claimedFree;
    if (claimed.includes(level)) return "claimed";
    if (track === "premium" && !premium) return "locked";
    if (level > currentLevel) return "future";
    return "claimable";
  };

  const onClaim = (level: number, track: Track) => {
    const res = claimLevel(level, track);
    if (res.ok) {
      toast.success(res.message, {
        description: track === "premium" ? "Premium ödül" : "Ücretsiz ödül",
      });
    } else {
      toast.error(res.message);
    }
  };

  return (
    <div className="glass-card overflow-hidden p-0">
      {/* Track labels */}
      <div className="grid grid-cols-[5.5rem_1fr] gap-0 border-b border-border/60">
        <div className="flex flex-col justify-around py-4 pl-4 text-xs font-semibold uppercase tracking-wider">
          <span className="flex h-16 items-center gap-1.5 text-amber-400 sm:h-[72px]">
            <Crown className="size-3.5" /> Premium
          </span>
          <span className="flex h-8 items-center text-muted-foreground">Seviye</span>
          <span className="flex h-16 items-center gap-1.5 text-muted-foreground sm:h-[72px]">
            <Gift className="size-3.5" /> Ücretsiz
          </span>
        </div>
        <div className="flex items-center justify-end gap-2 py-4 pr-4 text-xs text-muted-foreground">
          <Sparkles className="size-3.5 text-primary" />
          {currentLevel}/100 seviye
        </div>
      </div>

      {/* Scrollable rail */}
      <div className="grid grid-cols-[5.5rem_1fr]">
        <div aria-hidden />
        <div
          ref={scrollRef}
          className="flex gap-2 overflow-x-auto p-4 [scrollbar-width:thin]"
        >
          {LEVELS.map((lvl) => {
            const isCurrent = lvl.level === currentLevel;
            const reached = lvl.level <= currentLevel;
            return (
              <div
                key={lvl.level}
                ref={isCurrent ? currentRef : undefined}
                className="flex shrink-0 flex-col items-center gap-2"
              >
                <RewardTile
                  reward={lvl.premium}
                  state={tileState(lvl.level, "premium", true)}
                  onClick={() => onClaim(lvl.level, "premium")}
                />
                <span
                  className={cn(
                    "grid size-8 place-items-center rounded-full text-xs font-black tabular-nums ring-1 transition",
                    lvl.isMilestone && "ring-2",
                    isCurrent
                      ? "bg-primary text-primary-foreground ring-primary shadow-glow"
                      : reached
                        ? "bg-primary/15 text-primary ring-primary/30"
                        : "bg-muted text-muted-foreground ring-border",
                  )}
                >
                  {lvl.level}
                </span>
                <RewardTile
                  reward={lvl.free}
                  state={tileState(lvl.level, "free", !!lvl.free)}
                  onClick={() => onClaim(lvl.level, "free")}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
