"use client";

import { History, MapPin, Shield, Bomb } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MapHistoryEntry, PlayerHistoryEntry } from "../types";

const dateFmt = new Intl.DateTimeFormat("tr-TR", {
  hour: "2-digit",
  minute: "2-digit",
});

export function MapHistory({ entries }: { entries: MapHistoryEntry[] }) {
  return (
    <div className="glass-card p-5">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        <MapPin className="size-4 text-sky-400" />
        Harita Geçmişi
      </h3>
      <ul className="flex flex-col divide-y divide-border/60">
        {entries.map((m) => (
          <li key={m.id} className="flex items-center gap-3 py-2.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-background/50 ring-1 ring-border">
              {m.winner === "CT" ? (
                <Shield className="size-4 text-sky-400" />
              ) : (
                <Bomb className="size-4 text-amber-400" />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-mono text-sm font-medium">{m.map}</p>
              <p className="text-[11px] text-muted-foreground">
                {m.mode} · {m.durationMin} dk · {dateFmt.format(new Date(m.endedAt))}
              </p>
            </div>
            <span className="shrink-0 font-mono text-sm font-bold">
              <span className="text-sky-400">{m.scoreCT}</span>
              <span className="text-muted-foreground"> : </span>
              <span className="text-amber-400">{m.scoreT}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PlayerHistory({ entries }: { entries: PlayerHistoryEntry[] }) {
  return (
    <div className="glass-card p-5">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        <History className="size-4 text-primary" />
        Oyuncu Geçmişi
      </h3>
      <ul className="flex flex-col divide-y divide-border/60">
        {entries.map((p) => (
          <li key={p.id} className="flex items-center gap-3 py-2.5">
            <span
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br text-[10px] font-bold text-white",
                p.avatarColor,
              )}
            >
              {p.name.slice(0, 2).toUpperCase()}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{p.name}</p>
              <p className="truncate font-mono text-[11px] text-muted-foreground">
                {p.map} · {p.durationMin} dk
              </p>
            </div>
            <span className="shrink-0 text-center font-mono text-xs">
              <span className="font-bold">{p.kills}</span>
              <span className="text-muted-foreground">/{p.deaths}/{p.assists}</span>
            </span>
            <span
              className={cn(
                "w-7 shrink-0 text-center text-xs font-black",
                p.result === "win" ? "text-success" : "text-destructive",
              )}
            >
              {p.result === "win" ? "G" : "M"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
