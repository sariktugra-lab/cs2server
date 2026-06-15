"use client";

import { motion } from "framer-motion";
import { Minus, TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { staggerContainer, staggerItem } from "@/features/home/motion";
import { TRAITS } from "../constants";
import type { TraitScores } from "../types";

export function TraitBreakdown({
  traits,
  lastWeek,
}: {
  traits: TraitScores;
  lastWeek: TraitScores;
}) {
  return (
    <div className="glass-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Özellik Dağılımı
        </h3>
        <span className="text-[11px] text-muted-foreground">Haftalık değişim →</span>
      </div>

      <motion.ul
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="space-y-3"
      >
        {TRAITS.map((trait) => {
          const score = traits[trait.id];
          const delta = score - lastWeek[trait.id];
          const Icon = trait.icon;
          return (
            <motion.li key={trait.id} variants={staggerItem} className="flex items-center gap-3">
              <span className={cn("grid size-8 shrink-0 place-items-center rounded-lg bg-background/50 ring-1 ring-border", trait.accent)}>
                <Icon className="size-4" />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{trait.label}</span>
                  <span className="font-mono font-bold tabular-nums">{score}</span>
                </div>
                <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-muted">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: trait.color }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${score}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
                  />
                </div>
              </div>

              <Delta value={delta} />
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  );
}

function Delta({ value }: { value: number }) {
  if (value === 0) {
    return (
      <span className="inline-flex w-10 shrink-0 items-center justify-end text-muted-foreground/60">
        <Minus className="size-3.5" />
      </span>
    );
  }
  const up = value > 0;
  return (
    <span
      className={cn(
        "inline-flex w-10 shrink-0 items-center justify-end gap-0.5 text-xs font-bold",
        up ? "text-success" : "text-destructive",
      )}
    >
      {up ? <TrendingUp className="size-3.5" /> : <TrendingDown className="size-3.5" />}
      {Math.abs(value)}
    </span>
  );
}
