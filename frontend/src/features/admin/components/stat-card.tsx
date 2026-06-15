"use client";

import { motion } from "framer-motion";
import { type LucideIcon, TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { staggerItem } from "@/features/home/motion";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  sub?: string;
  accent?: string;
  delta?: number; // % change
  live?: boolean;
}

export function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  accent = "text-primary",
  delta,
  live,
}: StatCardProps) {
  return (
    <motion.div variants={staggerItem} className="glass-card glass-hover flex flex-col gap-2 p-4">
      <div className="flex items-center justify-between">
        <span className={cn("grid size-9 place-items-center rounded-xl bg-background/50 ring-1 ring-border", accent)}>
          <Icon className="size-4.5" />
        </span>
        {live && (
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-success" />
          </span>
        )}
        {delta !== undefined && (
          <span className={cn("inline-flex items-center gap-0.5 text-xs font-semibold", delta >= 0 ? "text-success" : "text-destructive")}>
            {delta >= 0 ? <TrendingUp className="size-3.5" /> : <TrendingDown className="size-3.5" />}
            {Math.abs(delta)}%
          </span>
        )}
      </div>
      <div>
        <motion.p
          key={value}
          initial={{ opacity: 0.5, y: 3 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="text-2xl font-black tabular-nums"
        >
          {value}
        </motion.p>
        <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
        {sub && <p className="mt-0.5 text-[11px] text-muted-foreground">{sub}</p>}
      </div>
    </motion.div>
  );
}
