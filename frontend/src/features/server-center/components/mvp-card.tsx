"use client";

import { Crown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MvpInfo } from "../types";

export function MvpCard({ mvp }: { mvp: MvpInfo }) {
  const initials = mvp.name.slice(0, 2).toUpperCase();
  return (
    <div className="glass-card relative overflow-hidden p-5">
      <div className="pointer-events-none absolute -right-16 -top-16 size-44 rounded-full bg-amber-500/15 blur-[80px]" />
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        <Crown className="size-4 text-amber-400" />
        Round MVP
      </h3>

      <div className="flex items-center gap-4">
        <div className="relative">
          <div
            className={cn(
              "grid size-16 place-items-center rounded-2xl bg-gradient-to-br text-xl font-black text-white ring-2 ring-amber-400/60 shadow-[0_0_28px_-6px_oklch(0.8_0.16_85)]",
              mvp.avatarColor,
            )}
          >
            {initials}
          </div>
          <Crown className="absolute -top-3 left-1/2 size-5 -translate-x-1/2 text-amber-400" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-lg font-black">{mvp.name}</p>
          <p className={cn("text-xs font-semibold", mvp.team === "CT" ? "text-sky-400" : "text-amber-400")}>
            {mvp.team === "CT" ? "Counter-Terrorist" : "Terrorist"}
          </p>
          <div className="mt-2 flex gap-4 font-mono text-sm">
            <span><b className="text-success">{mvp.kills}</b><span className="text-muted-foreground"> K</span></span>
            <span><b className="text-rose-400">{mvp.deaths}</b><span className="text-muted-foreground"> D</span></span>
            <span><b className="text-primary">{Math.round(mvp.score)}</b><span className="text-muted-foreground"> Skor</span></span>
          </div>
        </div>
      </div>
    </div>
  );
}
