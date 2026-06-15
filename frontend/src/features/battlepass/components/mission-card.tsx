"use client";

import { motion } from "framer-motion";
import { Check, Clock, Coins, Globe, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { staggerItem } from "@/features/home/motion";
import { getMissionMeta } from "../constants";
import type { Mission } from "../types";

export function MissionCard({
  mission,
  onClaim,
}: {
  mission: Mission;
  onClaim: (id: string) => void;
}) {
  const meta = getMissionMeta(mission.type);
  const Icon = meta.icon;
  const pct = Math.min(100, Math.round((mission.progress / mission.target) * 100));
  const complete = mission.progress >= mission.target;

  const sharedPct = mission.shared
    ? Math.min(100, Math.round((mission.shared.current / mission.shared.goal) * 100))
    : null;

  return (
    <motion.div
      variants={staggerItem}
      className={cn(
        "glass-card glass-hover flex flex-col gap-3 p-4",
        mission.claimed && "opacity-70",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className={cn("grid size-9 place-items-center rounded-lg bg-background/50 ring-1 ring-border", meta.accent)}>
            <Icon className="size-4" />
          </span>
          <div>
            <h3 className="font-semibold leading-tight">{mission.title}</h3>
            <p className="text-xs text-muted-foreground">{mission.description}</p>
          </div>
        </div>
        {mission.expiresInH != null && (
          <span className="inline-flex shrink-0 items-center gap-1 text-[11px] text-muted-foreground">
            <Clock className="size-3" />
            {mission.expiresInH}sa
          </span>
        )}
      </div>

      {/* Shared (community/clan) progress */}
      {sharedPct != null && (
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Globe className="size-3" /> Topluluk ilerlemesi
            </span>
            <span className="font-mono">
              {mission.shared!.current.toLocaleString("tr-TR")}/
              {mission.shared!.goal.toLocaleString("tr-TR")}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-primary" style={{ width: `${sharedPct}%` }} />
          </div>
        </div>
      )}

      {/* Personal progress */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">İlerleme</span>
          <span className="font-mono font-medium">
            {mission.progress.toLocaleString("tr-TR")}/{mission.target.toLocaleString("tr-TR")}
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
          <motion.div
            className={cn("h-full rounded-full", complete ? "bg-success" : "bg-primary")}
            initial={{ width: 0 }}
            whileInView={{ width: `${pct}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          />
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between">
        <div className="flex items-center gap-3 text-xs font-semibold">
          <span className="inline-flex items-center gap-1 text-primary">
            <Zap className="size-3.5" />
            {mission.xp}
          </span>
          <span className="inline-flex items-center gap-1 text-amber-400">
            <Coins className="size-3.5" />
            {mission.coins}
          </span>
        </div>
        {mission.claimed ? (
          <Button size="sm" variant="outline" disabled className="gap-1.5">
            <Check className="size-4 text-success" />
            Alındı
          </Button>
        ) : (
          <Button size="sm" disabled={!complete} onClick={() => onClaim(mission.id)}>
            {complete ? "Topla" : `%${pct}`}
          </Button>
        )}
      </div>
    </motion.div>
  );
}
