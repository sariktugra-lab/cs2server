"use client";

import { motion } from "framer-motion";
import { Crown, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useBattlePassStore } from "../battlepass.store";
import { levelInfo, SEASON_NAME } from "../constants";
import { Countdown } from "./countdown";
import { PremiumDialog } from "./premium-dialog";

export function SeasonHeader() {
  const totalXp = useBattlePassStore((s) => s.totalXp);
  const premium = useBattlePassStore((s) => s.premium);
  const info = levelInfo(totalXp);
  const pct = Math.round((info.into / info.per) * 100);

  return (
    <div className="glass-card relative overflow-hidden p-6 sm:p-8">
      <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-primary/20 blur-[110px]" />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-primary/15 text-primary ring-1 ring-primary/25">
              <Zap className="mr-1 size-3" />
              Aktif Sezon
            </Badge>
            {premium ? (
              <Badge className="bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/25">
                <Crown className="mr-1 size-3" />
                Premium
              </Badge>
            ) : (
              <Badge variant="secondary">Ücretsiz</Badge>
            )}
          </div>

          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            {SEASON_NAME.split(":")[0]}:{" "}
            <span className="text-gradient">
              {SEASON_NAME.split(":")[1]?.trim()}
            </span>
          </h1>

          {/* Level + XP */}
          <div className="mt-5 flex items-center gap-4">
            <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary to-warning text-2xl font-black text-primary-foreground shadow-glow">
              {info.level}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Seviye {info.level}</span>
                <span className="font-mono">
                  {info.isMax
                    ? "MAKS"
                    : `${info.into.toLocaleString("tr-TR")} / ${info.per.toLocaleString("tr-TR")} XP`}
                </span>
              </div>
              <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-muted">
                <motion.div
                  className="relative h-full rounded-full bg-gradient-to-r from-primary via-warning to-primary"
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                >
                  <span className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/30 to-transparent bg-[length:200%_100%]" />
                </motion.div>
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Sonraki seviyeye {(info.per - info.into).toLocaleString("tr-TR")} XP
              </p>
            </div>
          </div>
        </div>

        {/* Countdown + premium */}
        <div className="flex flex-col items-start gap-4 lg:items-end">
          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Sezon Bitişine
            </span>
            <Countdown />
          </div>
          {!premium && <PremiumDialog />}
        </div>
      </div>
    </div>
  );
}
