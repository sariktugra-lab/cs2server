"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { staggerContainer } from "@/features/home/motion";
import { useBattlePassStore } from "../battlepass.store";
import { MISSION_TYPES } from "../constants";
import type { MissionType } from "../types";
import { MissionCard } from "./mission-card";

export function MissionsPanel() {
  const missions = useBattlePassStore((s) => s.missions);
  const claimMission = useBattlePassStore((s) => s.claimMission);
  const claimAll = useBattlePassStore((s) => s.claimAllMissions);
  const [type, setType] = useState<MissionType>("daily");

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const m of missions) {
      if (!m.claimed && m.progress >= m.target) {
        map[m.type] = (map[m.type] ?? 0) + 1;
      }
    }
    return map;
  }, [missions]);

  const list = missions.filter((m) => m.type === type);
  const claimableTotal = Object.values(counts).reduce((a, b) => a + b, 0);

  const onClaim = (id: string) => {
    const res = claimMission(id);
    if (res.ok) toast.success(res.message);
    else toast.error(res.message);
  };

  const onClaimAll = () => {
    const res = claimAll();
    if (res.ok) toast.success(res.message);
    else toast.error(res.message);
  };

  return (
    <div className="space-y-5">
      {/* Type tabs + claim all */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="-mx-1 overflow-x-auto pb-1">
          <div className="flex min-w-max gap-2 px-1">
            {MISSION_TYPES.map((mt) => {
              const Icon = mt.icon;
              const active = type === mt.id;
              return (
                <button
                  key={mt.id}
                  onClick={() => setType(mt.id)}
                  className={cn(
                    "relative inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors",
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="mission-pill"
                      className="absolute inset-0 rounded-xl bg-primary/15 ring-1 ring-primary/30"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <Icon className={cn("relative size-4", active && mt.accent)} />
                  <span className="relative whitespace-nowrap">{mt.label}</span>
                  {counts[mt.id] ? (
                    <Badge className="relative size-4 justify-center p-0 text-[10px]">
                      {counts[mt.id]}
                    </Badge>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        <Button
          onClick={onClaimAll}
          disabled={claimableTotal === 0}
          className="gap-2 self-start lg:self-auto"
        >
          <CheckCheck className="size-4" />
          Tümünü Topla{claimableTotal > 0 && ` (${claimableTotal})`}
        </Button>
      </div>

      {/* Mission grid */}
      <motion.div
        key={type}
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
      >
        {list.map((mission) => (
          <MissionCard key={mission.id} mission={mission} onClaim={onClaim} />
        ))}
      </motion.div>
    </div>
  );
}
