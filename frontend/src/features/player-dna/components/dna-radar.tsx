"use client";

import { RadarChart, type RadarSeries } from "@/features/leaderboard/components/charts/radar-chart";
import { getTrait, TRAIT_ORDER } from "../constants";
import type { TraitScores } from "../types";

export function DnaRadar({
  traits,
  lastWeek,
}: {
  traits: TraitScores;
  lastWeek: TraitScores;
}) {
  const axes = TRAIT_ORDER.map((id) => getTrait(id).short);
  const series: RadarSeries[] = [
    {
      name: "Geçen Hafta",
      color: "oklch(0.68 0.01 264)",
      values: TRAIT_ORDER.map((id) => lastWeek[id] / 100),
    },
    {
      name: "Bu Hafta",
      color: "var(--primary)",
      values: TRAIT_ORDER.map((id) => traits[id] / 100),
    },
  ];

  return (
    <div className="glass-card flex flex-col items-center p-5">
      <h3 className="mb-2 self-start text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        DNA Radarı
      </h3>
      <div className="text-primary">
        <RadarChart axes={axes} series={series} size={300} />
      </div>
      <div className="mt-2 flex items-center gap-4 text-xs">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-primary" /> Bu Hafta
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-muted-foreground" /> Geçen Hafta
        </span>
      </div>
    </div>
  );
}
