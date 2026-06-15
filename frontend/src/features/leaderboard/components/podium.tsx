"use client";

import { motion } from "framer-motion";
import { Crown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CategoryDef } from "../constants";
import type { LeaderboardEntry } from "../types";

const order = [1, 0, 2]; // silver, gold, bronze visual order
const podiumStyles = [
  { ring: "ring-amber-400/70", glow: "shadow-[0_0_40px_-8px_oklch(0.8_0.16_85)]", badge: "from-amber-300 to-amber-600 text-amber-950", h: "sm:h-8" },
  { ring: "ring-slate-300/60", glow: "", badge: "from-slate-200 to-slate-400 text-slate-900", h: "sm:h-16" },
  { ring: "ring-orange-400/60", glow: "", badge: "from-orange-300 to-orange-700 text-orange-950", h: "sm:h-2" },
];

export function Podium({
  entries,
  def,
}: {
  entries: LeaderboardEntry[];
  def: CategoryDef;
}) {
  if (entries.length < 3) return null;

  return (
    <div className="grid grid-cols-3 items-end gap-3 sm:gap-5">
      {order.map((idx, position) => {
        const entry = entries[idx];
        const style = podiumStyles[idx];
        const isFirst = idx === 0;
        const initials = entry.name.slice(0, 2).toUpperCase();

        return (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: position * 0.12, duration: 0.5 }}
            className={cn("flex flex-col items-center", style.h)}
          >
            <div
              className={cn(
                "glass-card glass-hover flex w-full flex-col items-center gap-2 p-4",
                isFirst && "ring-2",
                isFirst && style.ring,
              )}
            >
              <div className="relative">
                {isFirst && (
                  <Crown className="absolute -top-6 left-1/2 size-6 -translate-x-1/2 text-amber-400" />
                )}
                <div
                  className={cn(
                    "grid place-items-center rounded-2xl bg-gradient-to-br text-lg font-black text-white ring-2",
                    entry.avatarColor,
                    style.ring,
                    style.glow,
                    isFirst ? "size-20" : "size-16",
                  )}
                >
                  {initials}
                </div>
                <span
                  className={cn(
                    "absolute -bottom-2 left-1/2 grid size-7 -translate-x-1/2 place-items-center rounded-full bg-gradient-to-br text-xs font-black ring-2 ring-card",
                    style.badge,
                  )}
                >
                  {entry.rank}
                </span>
              </div>

              <p className="mt-2 max-w-full truncate text-center font-bold">
                {entry.name}
              </p>
              <p className="truncate text-[11px] text-muted-foreground">
                {entry.region}
              </p>
              <p className={cn("font-mono text-lg font-black", def.accent)}>
                {def.format(entry.value)}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
