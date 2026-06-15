"use client";

import { motion } from "framer-motion";
import { PERIODS } from "../constants";
import { cn } from "@/lib/utils";
import type { TimePeriod } from "../types";

interface PeriodSelectorProps {
  active: TimePeriod;
  onChange: (id: TimePeriod) => void;
}

export function PeriodSelector({ active, onChange }: PeriodSelectorProps) {
  return (
    <div className="inline-flex w-full overflow-x-auto rounded-xl bg-muted/60 p-1 sm:w-auto">
      {PERIODS.map((p) => {
        const isActive = p.id === active;
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => onChange(p.id)}
            className={cn(
              "relative flex-1 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors sm:flex-none",
              isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {isActive && (
              <motion.span
                layoutId="period-pill"
                className="absolute inset-0 rounded-lg bg-background shadow-sm ring-1 ring-border"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative">{p.label}</span>
          </button>
        );
      })}
    </div>
  );
}
