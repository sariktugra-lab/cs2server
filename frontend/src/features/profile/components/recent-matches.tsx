"use client";

import { motion } from "framer-motion";
import { Crown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { staggerContainer, staggerItem } from "@/features/home/motion";
import type { MatchSummary, PlayerProfile } from "../types";

const resultMeta: Record<
  MatchSummary["result"],
  { label: string; bar: string; chip: string }
> = {
  win: { label: "G", bar: "bg-success", chip: "text-success" },
  loss: { label: "M", bar: "bg-destructive", chip: "text-destructive" },
  draw: { label: "B", bar: "bg-warning", chip: "text-warning" },
};

const dateFmt = new Intl.DateTimeFormat("tr-TR", {
  day: "2-digit",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
});

export function RecentMatches({ profile }: { profile: PlayerProfile }) {
  return (
    <motion.ul
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      className="flex flex-col gap-2.5"
    >
      {profile.recentMatches.map((match) => {
        const meta = resultMeta[match.result];
        const kd = (match.kills / Math.max(1, match.deaths)).toFixed(2);
        return (
          <motion.li
            key={match.id}
            variants={staggerItem}
            className="glass-card glass-hover flex items-center gap-3 p-3.5 sm:gap-4"
          >
            {/* Result accent bar */}
            <span className={cn("h-10 w-1 shrink-0 rounded-full", meta.bar)} />

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="truncate font-mono text-sm font-semibold">
                  {match.map}
                </span>
                {match.mvp && (
                  <Crown className="size-3.5 shrink-0 text-amber-400" />
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                {match.mode} · {dateFmt.format(new Date(match.playedAt))}
              </p>
            </div>

            {/* Score */}
            <div className="hidden text-center sm:block">
              <p className={cn("font-mono text-sm font-bold", meta.chip)}>
                {match.scoreA} : {match.scoreB}
              </p>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                Skor
              </p>
            </div>

            {/* KDA */}
            <div className="text-center">
              <p className="font-mono text-sm font-bold tabular-nums">
                {match.kills}/{match.deaths}/{match.assists}
              </p>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                K/D/A
              </p>
            </div>

            {/* K/D ratio */}
            <div className="hidden text-center sm:block">
              <p className="font-mono text-sm font-bold tabular-nums">{kd}</p>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                K/D
              </p>
            </div>

            <Badge
              variant="secondary"
              className={cn("size-7 shrink-0 justify-center p-0 font-black", meta.chip)}
            >
              {meta.label}
            </Badge>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
