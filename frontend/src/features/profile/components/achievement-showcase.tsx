"use client";

import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { staggerContainer, staggerItem } from "@/features/home/motion";
import type { PlayerProfile, ShowcaseAchievement } from "../types";

export function AchievementShowcase({ profile }: { profile: PlayerProfile }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      className="grid gap-3 sm:grid-cols-2"
    >
      {profile.achievements.map((ach) => (
        <AchievementCard key={ach.id} achievement={ach} />
      ))}
    </motion.div>
  );
}

function AchievementCard({ achievement }: { achievement: ShowcaseAchievement }) {
  const Icon = achievement.icon;
  const unlocked = achievement.unlockedAt !== null;
  const progressPct = achievement.progress
    ? Math.round(
        (achievement.progress.current / achievement.progress.target) * 100,
      )
    : 0;

  return (
    <motion.div
      variants={staggerItem}
      className={cn(
        "glass-card flex gap-3.5 p-4",
        unlocked ? "glass-hover" : "opacity-80",
      )}
    >
      <span
        className={cn(
          "grid size-12 shrink-0 place-items-center rounded-xl ring-1",
          unlocked
            ? "bg-primary/12 text-primary ring-primary/25"
            : "bg-muted/50 text-muted-foreground/60 ring-border",
        )}
      >
        {unlocked ? <Icon className="size-6" /> : <Lock className="size-5" />}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="truncate font-semibold">{achievement.name}</p>
          <span className="shrink-0 rounded-md bg-background/60 px-1.5 py-0.5 font-mono text-[11px] font-bold text-primary ring-1 ring-border">
            +{achievement.points}
          </span>
        </div>
        <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
          {achievement.description}
        </p>

        {achievement.progress && !unlocked ? (
          <div className="mt-2">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary/70"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="mt-1 font-mono text-[10px] text-muted-foreground">
              {achievement.progress.current.toLocaleString("tr-TR")} /{" "}
              {achievement.progress.target.toLocaleString("tr-TR")}
            </p>
          </div>
        ) : (
          <p className="mt-1.5 text-[10px] uppercase tracking-wider text-muted-foreground">
            Oyuncuların %{achievement.rarityPct}&apos;i kazandı
          </p>
        )}
      </div>
    </motion.div>
  );
}
