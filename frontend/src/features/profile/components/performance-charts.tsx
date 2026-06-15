"use client";

import type { ReactNode } from "react";
import { TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { LineChart } from "./charts/line-chart";
import { RadialProgress } from "./charts/radial-progress";
import { DonutChart, type DonutSegment } from "./charts/donut-chart";
import { BarChart } from "./charts/bar-chart";
import type { PlayerProfile } from "../types";

const DONUT_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

export function PerformanceCharts({ profile }: { profile: PlayerProfile }) {
  const elo = profile.eloHistory;
  const eloDelta = elo[elo.length - 1] - elo[0];

  const weaponSegments: DonutSegment[] = profile.weaponUsage.map((w, i) => ({
    label: w.weapon,
    value: w.kills,
    color: DONUT_COLORS[i % DONUT_COLORS.length],
  }));
  const totalKills = profile.weaponUsage.reduce((s, w) => s + w.kills, 0);

  const matchBars = profile.recentMatches
    .slice()
    .reverse()
    .map((m) => ({
      label: m.map.replace("de_", ""),
      value: Number((m.kills / Math.max(1, m.deaths)).toFixed(2)),
      highlight: m.result === "win",
    }));

  return (
    <div className="grid gap-4">
      {/* ELO trend */}
      <ChartCard
        title="ELO Gelişimi"
        action={
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-success">
            <TrendingUp className="size-4" />+{eloDelta} (sezon)
          </span>
        }
      >
        <div className="flex items-end justify-between">
          <div>
            <p className="font-mono text-3xl font-black text-gradient">
              {elo[elo.length - 1].toLocaleString("tr-TR")}
            </p>
            <p className="text-xs text-muted-foreground">Güncel ELO</p>
          </div>
        </div>
        <div className="mt-2 text-primary">
          <LineChart data={elo} height={90} />
        </div>
      </ChartCard>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Accuracy radials */}
        <ChartCard title="Nişan & Galibiyet">
          <div className="flex items-center justify-around py-2">
            <div className="text-emerald-400">
              <RadialProgress
                value={profile.hsPct}
                label={`${profile.hsPct}%`}
                sublabel="HS"
              />
            </div>
            <div className="text-violet-400">
              <RadialProgress
                value={profile.winRate}
                label={`${profile.winRate}%`}
                sublabel="Galibiyet"
              />
            </div>
          </div>
        </ChartCard>

        {/* Weapon usage donut */}
        <ChartCard title="Silah Kullanımı">
          <div className="flex items-center gap-5">
            <DonutChart
              segments={weaponSegments}
              centerLabel={`${(totalKills / 1000).toFixed(1)}K`}
              centerSub="Kill"
            />
            <ul className="flex-1 space-y-1.5">
              {profile.weaponUsage.map((w, i) => (
                <li
                  key={w.weapon}
                  className="flex items-center gap-2 text-sm"
                >
                  <span
                    className="size-2.5 shrink-0 rounded-full"
                    style={{ background: DONUT_COLORS[i % DONUT_COLORS.length] }}
                  />
                  <span className="flex-1 truncate">{w.weapon}</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {w.kills.toLocaleString("tr-TR")}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </ChartCard>
      </div>

      {/* Recent match K/D */}
      <ChartCard title="Son Maçlar — K/D">
        <BarChart
          data={matchBars}
          formatValue={(v) => v.toFixed(2)}
          className="pt-2"
        />
      </ChartCard>
    </div>
  );
}

function ChartCard({
  title,
  action,
  children,
  className,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("glass-card p-5", className)}>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          {title}
        </h3>
        {action}
      </div>
      {children}
    </div>
  );
}
