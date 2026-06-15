"use client";

import { motion } from "framer-motion";
import {
  Coins,
  Crosshair,
  Percent,
  Star,
  Target,
  Timer,
  TrendingUp,
  Trophy,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedCounter } from "@/features/home/components/animated-counter";
import { staggerContainer, staggerItem } from "@/features/home/motion";
import type { PlayerProfile } from "../types";

interface StatDef {
  icon: LucideIcon;
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  sub?: string;
  accent: string;
}

export function StatOverview({ profile }: { profile: PlayerProfile }) {
  const stats: StatDef[] = [
    { icon: Coins, value: profile.coins, label: "Coin", accent: "text-amber-400" },
    { icon: Star, value: profile.xp, label: "Toplam XP", accent: "text-primary" },
    { icon: TrendingUp, value: profile.level, label: "Seviye", accent: "text-chart-2" },
    { icon: Trophy, value: profile.rankPoints, label: "Rank Puanı", sub: profile.rankTier, accent: "text-chart-4" },
    { icon: Crosshair, value: profile.kd, label: "K/D Oranı", decimals: 2, accent: "text-rose-400" },
    { icon: Target, value: profile.hsPct, label: "HS %", suffix: "%", accent: "text-emerald-400" },
    { icon: Timer, value: profile.playtimeHours, label: "Oyun Süresi", suffix: " sa", accent: "text-sky-400" },
    { icon: Percent, value: profile.winRate, label: "Galibiyet %", suffix: "%", accent: "text-violet-400" },
  ];

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      className="grid grid-cols-2 gap-3 sm:grid-cols-4"
    >
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            variants={staggerItem}
            className="glass-card glass-hover flex items-center gap-3 p-4"
          >
            <span
              className={cn(
                "grid size-10 shrink-0 place-items-center rounded-xl bg-background/50 ring-1 ring-border",
                stat.accent,
              )}
            >
              <Icon className="size-5" />
            </span>
            <div className="min-w-0">
              <div className="truncate text-lg font-black tabular-nums sm:text-xl">
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
              </div>
              <p className="truncate text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                {stat.sub ?? stat.label}
              </p>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
