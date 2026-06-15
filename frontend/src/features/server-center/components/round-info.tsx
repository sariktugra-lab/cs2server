"use client";

import { motion } from "framer-motion";
import { Bomb, Clock, Shield, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import type { RoundInfo as Round, ServerLiveState } from "../types";

const phaseMeta: Record<Round["phase"], { label: string; tone: string }> = {
  freeze: { label: "Hazırlık", tone: "text-sky-400" },
  live: { label: "Canlı", tone: "text-success" },
  planted: { label: "Bomba Kuruldu", tone: "text-destructive" },
  over: { label: "Round Bitti", tone: "text-muted-foreground" },
};

const mmss = (s: number) => {
  const m = Math.floor(Math.max(0, s) / 60);
  const sec = Math.max(0, s) % 60;
  return `${m}:${String(sec).padStart(2, "0")}`;
};

export function RoundInfoCard({ live }: { live: ServerLiveState }) {
  const r = live.round;
  const meta = phaseMeta[r.phase];
  const total = live.scoreCT + live.scoreT || 1;
  const ctPct = (live.scoreCT / total) * 100;

  return (
    <div className="glass-card flex flex-col gap-4 p-5">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          <Target className="size-4 text-primary" />
          Round Bilgisi
        </h3>
        <span className={cn("text-xs font-bold uppercase tracking-wider", meta.tone)}>
          {meta.label}
        </span>
      </div>

      {/* Timer */}
      <div className="flex items-center justify-center gap-3">
        {r.bombPlanted ? (
          <motion.span
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="text-destructive"
          >
            <Bomb className="size-7" />
          </motion.span>
        ) : (
          <Clock className="size-7 text-muted-foreground" />
        )}
        <span
          className={cn(
            "font-mono text-4xl font-black tabular-nums",
            r.bombPlanted && "text-destructive",
          )}
        >
          {mmss(r.timeLeftSec)}
        </span>
      </div>

      <p className="text-center text-xs text-muted-foreground">
        Round {r.number} / {r.maxRounds}
      </p>

      {/* Score split */}
      <div>
        <div className="mb-1.5 flex items-center justify-between text-sm font-bold">
          <span className="inline-flex items-center gap-1.5 text-sky-400">
            <Shield className="size-4" /> CT {live.scoreCT}
          </span>
          <span className="inline-flex items-center gap-1.5 text-amber-400">
            {live.scoreT} T <Bomb className="size-4" />
          </span>
        </div>
        <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-amber-500/30">
          <motion.div
            className="h-full bg-sky-500"
            initial={false}
            animate={{ width: `${ctPct}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>
    </div>
  );
}
