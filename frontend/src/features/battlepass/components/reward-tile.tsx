"use client";

import { Check, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { REWARD_META } from "../constants";
import type { Reward } from "../types";

export type TileState = "claimed" | "claimable" | "locked" | "future" | "empty";

interface RewardTileProps {
  reward?: Reward;
  state: TileState;
  onClick?: () => void;
}

export function RewardTile({ reward, state, onClick }: RewardTileProps) {
  if (!reward || state === "empty") {
    return (
      <div className="grid h-16 w-16 place-items-center rounded-xl border border-dashed border-border/60 text-muted-foreground/40 sm:h-[72px] sm:w-[72px]">
        —
      </div>
    );
  }

  const Icon = REWARD_META[reward.type].icon;
  const claimable = state === "claimable";

  return (
    <button
      type="button"
      onClick={claimable ? onClick : undefined}
      disabled={!claimable}
      className={cn(
        "group relative grid h-16 w-16 place-items-center overflow-hidden rounded-xl bg-gradient-to-br ring-1 transition sm:h-[72px] sm:w-[72px]",
        reward.preview,
        claimable
          ? "ring-primary/60 hover:scale-105 hover:ring-primary cursor-pointer animate-pulse"
          : "ring-border",
        (state === "locked" || state === "future") && "opacity-40 grayscale",
      )}
      title={reward.label}
    >
      <div className="absolute inset-0 bg-grid opacity-25" />
      <Icon className="relative size-6 text-white/90 drop-shadow" />
      {reward.amount && (
        <span className="absolute bottom-0.5 right-1 font-mono text-[9px] font-bold text-white/90">
          {reward.amount >= 1000 ? `${reward.amount / 1000}k` : reward.amount}
        </span>
      )}

      {state === "claimed" && (
        <span className="absolute inset-0 grid place-items-center bg-black/55">
          <Check className="size-6 text-success" />
        </span>
      )}
      {state === "locked" && (
        <span className="absolute right-1 top-1 text-white/80">
          <Lock className="size-3" />
        </span>
      )}
    </button>
  );
}
