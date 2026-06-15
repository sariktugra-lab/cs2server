"use client";

import { Activity, Cpu, LineChart as LineIcon, MemoryStick, Users } from "lucide-react";
import { LineChart } from "@/features/profile/components/charts/line-chart";
import { cn } from "@/lib/utils";
import type { HistoryPoint } from "../types";

export function PerfCharts({ history }: { history: HistoryPoint[] }) {
  const last = history[history.length - 1];

  const charts = [
    { label: "Oyuncu", icon: Users, data: history.map((h) => h.players), value: String(last?.players ?? 0), tone: "text-primary" },
    { label: "Sunucu FPS", icon: Activity, data: history.map((h) => h.fps), value: String(last?.fps ?? 0), tone: "text-emerald-400" },
    { label: "CPU %", icon: Cpu, data: history.map((h) => h.cpu), value: `${last?.cpu ?? 0}%`, tone: "text-amber-400" },
    { label: "RAM %", icon: MemoryStick, data: history.map((h) => h.ram), value: `${last?.ram ?? 0}%`, tone: "text-sky-400" },
  ];

  return (
    <div className="glass-card p-5">
      <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        <LineIcon className="size-4 text-primary" />
        Sunucu Geçmişi (son {history.length} sn)
      </h3>
      <div className="grid gap-4 sm:grid-cols-2">
        {charts.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="rounded-xl bg-background/40 p-4 ring-1 ring-border">
              <div className="mb-1 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  <Icon className={cn("size-3.5", c.tone)} />
                  {c.label}
                </span>
                <span className={cn("font-mono text-sm font-bold", c.tone)}>{c.value}</span>
              </div>
              <div className={c.tone}>
                <LineChart data={c.data.length > 1 ? c.data : [...c.data, ...c.data]} height={56} strokeWidth={1.5} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
