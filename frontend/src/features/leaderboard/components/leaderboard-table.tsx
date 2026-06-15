"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, TrendingDown, TrendingUp, UserSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CategoryDef } from "../constants";
import type { LeaderboardEntry } from "../types";

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
  def: CategoryDef;
  updatedIds: Set<string>;
  comparedIds: string[];
  onCompare: (id: string) => void;
}

const rankAccent = (rank: number) =>
  rank === 1
    ? "text-amber-400"
    : rank === 2
      ? "text-slate-300"
      : rank === 3
        ? "text-orange-400"
        : "text-muted-foreground";

export function LeaderboardTable({
  entries,
  def,
  updatedIds,
  comparedIds,
  onCompare,
}: LeaderboardTableProps) {
  if (entries.length === 0) {
    return (
      <div className="glass-card flex flex-col items-center gap-2 p-12 text-center">
        <UserSearch className="size-8 text-muted-foreground" />
        <p className="font-semibold">Sonuç bulunamadı</p>
        <p className="text-sm text-muted-foreground">
          Arama veya filtre kriterlerini değiştirmeyi dene.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl">
      {/* Header (desktop) */}
      <div className="hidden grid-cols-[3rem_1fr_7rem_8rem_3rem] gap-3 px-4 pb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground sm:grid">
        <span className="text-center">#</span>
        <span>Oyuncu</span>
        <span>Bölge</span>
        <span className="text-right">{def.short}</span>
        <span />
      </div>

      <motion.ul layout className="flex flex-col gap-2">
        <AnimatePresence initial={false}>
          {entries.map((entry) => {
            const live = updatedIds.has(entry.id);
            const compared = comparedIds.includes(entry.id);
            const initials = entry.name.slice(0, 2).toUpperCase();

            return (
              <motion.li
                key={entry.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className={cn(
                  "glass-card glass-hover relative grid grid-cols-[2rem_1fr_auto] items-center gap-3 overflow-hidden p-3 sm:grid-cols-[3rem_1fr_7rem_8rem_3rem] sm:p-3.5",
                  compared && "ring-1 ring-primary/50",
                )}
              >
                {/* Live flash */}
                {live && (
                  <motion.span
                    key={entry.value}
                    aria-hidden
                    initial={{ opacity: 0.22 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 1.4 }}
                    className="pointer-events-none absolute inset-0 bg-primary"
                  />
                )}

                {/* Rank + trend */}
                <div className="relative flex items-center justify-center">
                  <span
                    className={cn(
                      "font-mono text-base font-black tabular-nums sm:text-lg",
                      rankAccent(entry.rank),
                    )}
                  >
                    {entry.rank}
                  </span>
                </div>

                {/* Identity */}
                <div className="relative flex min-w-0 items-center gap-3">
                  <span
                    className={cn(
                      "grid size-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br text-xs font-bold text-white ring-1 ring-white/10",
                      entry.avatarColor,
                    )}
                  >
                    {entry.isClan ? entry.meta?.tag?.slice(0, 3) : initials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{entry.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {entry.subtitle}
                    </p>
                  </div>
                  <TrendBadge entry={entry} />
                </div>

                {/* Region (desktop) */}
                <span className="relative hidden truncate text-sm text-muted-foreground sm:block">
                  {entry.region}
                </span>

                {/* Value */}
                <span
                  className={cn(
                    "relative whitespace-nowrap text-right font-mono text-sm font-black tabular-nums sm:text-base",
                    def.accent,
                  )}
                >
                  {def.format(entry.value)}
                </span>

                {/* Compare */}
                {!entry.isClan && (
                  <div className="relative hidden justify-end sm:flex">
                    <Button
                      variant={compared ? "default" : "outline"}
                      size="icon-sm"
                      onClick={() => onCompare(entry.id)}
                      aria-label="Karşılaştırmaya ekle"
                    >
                      <Plus
                        className={cn(
                          "size-4 transition-transform",
                          compared && "rotate-45",
                        )}
                      />
                    </Button>
                  </div>
                )}
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}

function TrendBadge({ entry }: { entry: LeaderboardEntry }) {
  if (entry.trend === "same") {
    return <Minus className="size-3.5 shrink-0 text-muted-foreground/60" />;
  }
  const up = entry.trend === "up";
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-0.5 text-xs font-semibold",
        up ? "text-success" : "text-destructive",
      )}
    >
      {up ? (
        <TrendingUp className="size-3.5" />
      ) : (
        <TrendingDown className="size-3.5" />
      )}
      {entry.trendDelta}
    </span>
  );
}
