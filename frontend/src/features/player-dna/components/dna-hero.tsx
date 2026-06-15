"use client";

import { motion } from "framer-motion";
import { Dna, TrendingUp } from "lucide-react";
import { RadialProgress } from "@/features/profile/components/charts/radial-progress";
import { cn } from "@/lib/utils";
import { getTrait, ratingLabel, TRAIT_ORDER } from "../constants";
import type { Archetype, TraitScores } from "../types";

export function DnaHero({
  overall,
  archetype,
  traits,
  lastWeek,
}: {
  overall: number;
  archetype: Archetype;
  traits: TraitScores;
  lastWeek: TraitScores;
}) {
  const top3 = [...TRAIT_ORDER].sort((a, b) => traits[b] - traits[a]).slice(0, 3);
  const overallLastWeek = Math.round(
    TRAIT_ORDER.reduce((s, k) => s + lastWeek[k], 0) / TRAIT_ORDER.length,
  );
  const delta = overall - overallLastWeek;

  return (
    <div className="glass-card relative overflow-hidden p-6 sm:p-8">
      <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-primary/20 blur-[110px]" />
      <div className="relative flex flex-col items-center gap-6 sm:flex-row sm:items-center">
        {/* Overall score ring */}
        <div className="text-primary">
          <RadialProgress
            value={overall}
            size={140}
            strokeWidth={12}
            label={String(overall)}
            sublabel="DNA Skoru"
          />
        </div>

        <div className="min-w-0 flex-1 text-center sm:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary ring-1 ring-primary/20">
            <Dna className="size-3.5" />
            Oyuncu DNA'sı
          </span>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            {archetype.name}
          </h1>
          <p className="mt-1 text-muted-foreground">{archetype.tagline}</p>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">
              {ratingLabel(overall)}
            </span>
            {delta !== 0 && (
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
                  delta > 0 ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive",
                )}
              >
                <TrendingUp className={cn("size-3.5", delta < 0 && "rotate-180")} />
                {delta > 0 ? "+" : ""}
                {delta} bu hafta
              </span>
            )}
          </div>

          {/* Top traits */}
          <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
            {top3.map((id, i) => {
              const meta = getTrait(id);
              const Icon = meta.icon;
              return (
                <motion.span
                  key={id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-background/50 px-2.5 py-1.5 text-xs font-semibold ring-1 ring-border"
                >
                  <Icon className={cn("size-3.5", meta.accent)} />
                  {meta.label}
                  <span className="font-mono text-muted-foreground">{traits[id]}</span>
                </motion.span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
