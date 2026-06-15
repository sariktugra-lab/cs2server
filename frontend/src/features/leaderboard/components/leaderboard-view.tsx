"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Trophy } from "lucide-react";
import { Container } from "@/components/common/container";
import { cn } from "@/lib/utils";
import { useLeaderboard } from "../hooks/use-leaderboard";
import type { CategoryDef } from "../constants";
import type { LeaderboardEntry } from "../types";
import { CategoryTabs } from "./category-tabs";
import { PeriodSelector } from "./period-selector";
import { LeaderboardFilters } from "./leaderboard-filters";
import { Podium } from "./podium";
import { LeaderboardTable } from "./leaderboard-table";
import { Pagination } from "./pagination";
import { ComparisonPanel } from "./comparison-panel";

export function LeaderboardView() {
  const lb = useLeaderboard();
  const [compared, setCompared] = useState<string[]>([]);

  const toggleCompare = (id: string) =>
    setCompared((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length >= 2
          ? [prev[1], id]
          : [...prev, id],
    );

  return (
    <Container className="space-y-8 py-10 sm:py-12">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary ring-1 ring-primary/20">
            <Trophy className="size-3.5" />
            İstatistikler
          </span>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Sıralama & <span className="text-gradient">Liderlik Tablosu</span>
          </h1>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            8 kategori, 5 zaman dilimi. Filtrele, ara, karşılaştır ve canlı
            güncellemeleri izle.
          </p>
        </div>
        {lb.realtime && (
          <div className="inline-flex items-center gap-2 self-start rounded-full glass px-3 py-1.5 text-xs sm:self-auto">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-70" />
              <span className="relative inline-flex size-2.5 rounded-full bg-success" />
            </span>
            Canlı güncelleniyor
          </div>
        )}
      </div>

      {/* Category tabs */}
      <CategoryTabs active={lb.category} onChange={lb.setCategory} />

      {/* Period + filters */}
      <div className="space-y-3">
        <PeriodSelector active={lb.period} onChange={lb.setPeriod} />
        <LeaderboardFilters
          search={lb.search}
          onSearch={lb.setSearch}
          region={lb.region}
          onRegion={lb.setRegion}
          realtime={lb.realtime}
          onRealtime={lb.setRealtime}
        />
      </div>

      {/* Podium (only when no search, page 1) */}
      {!lb.search && lb.page === 1 && (
        <Podium entries={lb.topThree} def={lb.def} />
      )}

      {/* Table + distribution */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <LeaderboardTable
            entries={lb.entries}
            def={lb.def}
            updatedIds={lb.updatedIds}
            comparedIds={compared}
            onCompare={toggleCompare}
          />
          <Pagination
            page={lb.page}
            totalPages={lb.totalPages}
            totalEntries={lb.totalEntries}
            pageSize={lb.pageSize}
            onPage={lb.setPage}
          />
        </div>

        <div className="lg:col-span-1">
          <DistributionCard leaders={lb.leaders} def={lb.def} />
        </div>
      </div>

      {/* Comparison */}
      <ComparisonPanel
        players={lb.players}
        selected={compared}
        onChange={setCompared}
      />
    </Container>
  );
}

/** Horizontal bar distribution of the current category's top entries. */
function DistributionCard({
  leaders,
  def,
}: {
  leaders: LeaderboardEntry[];
  def: CategoryDef;
}) {
  const max = Math.max(1, ...leaders.map((l) => l.value));

  return (
    <div className="glass-card sticky top-24 p-5">
      <div className="mb-4 flex items-center gap-2">
        <BarChart3 className="size-4 text-primary" />
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          {def.label} — Dağılım
        </h3>
      </div>
      <ul className="space-y-3">
        {leaders.map((entry, i) => {
          const pct = Math.max(4, (entry.value / max) * 100);
          return (
            <li key={entry.id} className="space-y-1">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="flex min-w-0 items-center gap-1.5">
                  <span className="w-4 shrink-0 text-right font-mono text-muted-foreground">
                    {i + 1}
                  </span>
                  <span className="truncate font-medium">{entry.name}</span>
                </span>
                <span className={cn("shrink-0 font-mono font-semibold", def.accent)}>
                  {def.format(entry.value)}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-primary/60 to-primary"
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
