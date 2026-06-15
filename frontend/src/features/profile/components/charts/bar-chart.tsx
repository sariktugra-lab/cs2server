"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Bar {
  label: string;
  value: number;
  highlight?: boolean;
}

interface BarChartProps {
  data: Bar[];
  className?: string;
  height?: number;
  formatValue?: (v: number) => string;
}

/** Vertical bar chart with grow-in animation. Pure CSS/flex, no dependency. */
export function BarChart({
  data,
  className,
  height = 140,
  formatValue,
}: BarChartProps) {
  const max = Math.max(...data.map((d) => d.value)) || 1;

  return (
    <div className={cn("flex items-end gap-3", className)} style={{ height }}>
      {data.map((bar) => {
        const pct = Math.max(4, (bar.value / max) * 100);
        return (
          <div key={bar.label} className="flex flex-1 flex-col items-center gap-2">
            <span className="text-[11px] font-mono font-semibold tabular-nums text-muted-foreground">
              {formatValue ? formatValue(bar.value) : bar.value}
            </span>
            <div className="flex w-full flex-1 items-end">
              <motion.div
                className={cn(
                  "w-full rounded-t-md",
                  bar.highlight
                    ? "bg-gradient-to-t from-primary/40 to-primary"
                    : "bg-gradient-to-t from-muted to-muted-foreground/40",
                )}
                initial={{ height: 0 }}
                whileInView={{ height: `${pct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
              />
            </div>
            <span className="w-full truncate text-center text-[11px] text-muted-foreground">
              {bar.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
