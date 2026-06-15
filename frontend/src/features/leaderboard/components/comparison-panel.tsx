"use client";

import { useMemo } from "react";
import { ChevronDown, Swords, UserPlus, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { COMPARE_AXES } from "../constants";
import { RadarChart, type RadarSeries } from "./charts/radar-chart";
import type { PlayerStatRow } from "../types";

interface ComparisonPanelProps {
  players: PlayerStatRow[];
  selected: string[];
  onChange: (ids: string[]) => void;
}

const SERIES_COLORS = ["var(--primary)", "var(--chart-2)"];

const STAT_ROWS: { key: keyof PlayerStatRow; label: string; fmt: (v: number) => string }[] = [
  { key: "kills", label: "Kill", fmt: (v) => v.toLocaleString("tr-TR") },
  { key: "kd", label: "K/D", fmt: (v) => v.toFixed(2) },
  { key: "hsPct", label: "HS %", fmt: (v) => `${v}%` },
  { key: "winRate", label: "Galibiyet %", fmt: (v) => `${v}%` },
  { key: "mvp", label: "MVP", fmt: (v) => v.toLocaleString("tr-TR") },
  { key: "playtimeHours", label: "Oyun Süresi", fmt: (v) => `${v.toLocaleString("tr-TR")} sa` },
  { key: "rankPoints", label: "Rank Puanı", fmt: (v) => v.toLocaleString("tr-TR") },
  { key: "level", label: "Seviye", fmt: (v) => String(v) },
];

export function ComparisonPanel({
  players,
  selected,
  onChange,
}: ComparisonPanelProps) {
  const byId = useMemo(
    () => new Map(players.map((p) => [p.id, p])),
    [players],
  );
  const slotA = selected[0] ? byId.get(selected[0]) : undefined;
  const slotB = selected[1] ? byId.get(selected[1]) : undefined;

  const setSlot = (index: number, id: string) => {
    const next = [...selected];
    next[index] = id;
    onChange(next.filter((v, i, a) => v && a.indexOf(v) === i));
  };
  const clearSlot = (index: number) =>
    onChange(selected.filter((_, i) => i !== index));

  const series: RadarSeries[] = [slotA, slotB]
    .filter((p): p is PlayerStatRow => !!p)
    .map((p, i) => ({
      name: p.name,
      color: SERIES_COLORS[i],
      values: COMPARE_AXES.map((ax) =>
        Math.min(1, Number(p[ax.key]) / ax.max),
      ),
    }));

  const sortedPlayers = useMemo(
    () => [...players].sort((a, b) => a.name.localeCompare(b.name)),
    [players],
  );

  return (
    <div className="glass-card p-5 sm:p-6">
      <div className="mb-5 flex items-center gap-2">
        <Swords className="size-5 text-primary" />
        <h3 className="text-lg font-bold">Oyuncu Karşılaştırma</h3>
      </div>

      {/* Slot pickers */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <PlayerSlot
          player={slotA}
          players={sortedPlayers}
          color={SERIES_COLORS[0]}
          onPick={(id) => setSlot(0, id)}
          onClear={() => clearSlot(0)}
        />
        <span className="grid size-9 place-items-center rounded-full bg-muted font-black text-muted-foreground">
          VS
        </span>
        <PlayerSlot
          player={slotB}
          players={sortedPlayers}
          color={SERIES_COLORS[1]}
          onPick={(id) => setSlot(1, id)}
          onClear={() => clearSlot(1)}
        />
      </div>

      {series.length === 2 ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-[280px_1fr] lg:items-center">
          {/* Radar */}
          <div className="mx-auto text-primary">
            <RadarChart axes={COMPARE_AXES.map((a) => a.label)} series={series} />
          </div>

          {/* Stat table */}
          <div className="flex flex-col gap-1.5">
            {STAT_ROWS.map((row) => {
              const a = Number(slotA![row.key]);
              const b = Number(slotB![row.key]);
              const aWins = a > b;
              const bWins = b > a;
              return (
                <div
                  key={row.key}
                  className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-lg px-2 py-1.5 odd:bg-background/30"
                >
                  <span
                    className={cn(
                      "text-right font-mono text-sm tabular-nums",
                      aWins ? "font-bold text-primary" : "text-muted-foreground",
                    )}
                  >
                    {row.fmt(a)}
                  </span>
                  <span className="px-2 text-center text-[11px] uppercase tracking-wider text-muted-foreground">
                    {row.label}
                  </span>
                  <span
                    className={cn(
                      "text-left font-mono text-sm tabular-nums",
                      bWins ? "font-bold text-chart-2" : "text-muted-foreground",
                    )}
                  >
                    {row.fmt(b)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="mt-6 flex flex-col items-center gap-2 rounded-xl border border-dashed border-border py-10 text-center">
          <UserPlus className="size-7 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            Karşılaştırmak için iki oyuncu seç — tablodaki{" "}
            <span className="inline-flex size-4 translate-y-0.5 items-center justify-center rounded bg-muted text-foreground">
              +
            </span>{" "}
            butonunu kullan veya yukarıdan seç.
          </p>
        </div>
      )}
    </div>
  );
}

function PlayerSlot({
  player,
  players,
  color,
  onPick,
  onClear,
}: {
  player?: PlayerStatRow;
  players: PlayerStatRow[];
  color: string;
  onPick: (id: string) => void;
  onClear: () => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="h-auto min-w-0 flex-1 justify-between gap-2 p-2.5"
          >
            <span className="flex min-w-0 items-center gap-2">
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-lg text-xs font-bold text-white",
                  player ? `bg-gradient-to-br ${player.avatarColor}` : "bg-muted text-muted-foreground",
                )}
              >
                {player ? player.name.slice(0, 2).toUpperCase() : "?"}
              </span>
              <span className="min-w-0 text-left">
                <span className="block truncate text-sm font-semibold">
                  {player?.name ?? "Oyuncu Seç"}
                </span>
                {player && (
                  <span className="block truncate text-[11px] text-muted-foreground">
                    {player.tier}
                  </span>
                )}
              </span>
            </span>
            <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="max-h-72 w-56 overflow-y-auto">
          {players.map((p) => (
            <DropdownMenuItem key={p.id} onClick={() => onPick(p.id)}>
              <span
                className={cn(
                  "grid size-6 place-items-center rounded bg-gradient-to-br text-[10px] font-bold text-white",
                  p.avatarColor,
                )}
              >
                {p.name.slice(0, 2).toUpperCase()}
              </span>
              <span className="truncate">{p.name}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {player && (
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onClear}
          aria-label="Kaldır"
          style={{ color }}
        >
          <X className="size-4" />
        </Button>
      )}
    </div>
  );
}
