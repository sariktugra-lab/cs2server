"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Crown, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { PlayerProfile } from "../types";

export function BattlePassCard({ profile }: { profile: PlayerProfile }) {
  const bp = profile.battlePass;
  const tierPct = Math.round((bp.tier / bp.maxTier) * 100);
  const xpPct = Math.round((bp.xp / bp.xpForNext) * 100);

  return (
    <div className="glass-card relative overflow-hidden p-5">
      <div className="pointer-events-none absolute -right-16 -top-16 size-44 rounded-full bg-primary/20 blur-[80px]" />
      <div className="relative">
        <div className="flex items-center justify-between">
          <Badge className="bg-primary/15 text-primary ring-1 ring-primary/25">
            <Zap className="mr-1 size-3" />
            Sezon {bp.season}
          </Badge>
          {bp.premium && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400">
              <Crown className="size-3.5" />
              Premium
            </span>
          )}
        </div>

        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="font-mono text-3xl font-black text-gradient">
              {bp.tier}
              <span className="text-base text-muted-foreground">/{bp.maxTier}</span>
            </p>
            <p className="text-xs text-muted-foreground">Battle Pass Seviyesi</p>
          </div>
          <span className="font-mono text-sm text-muted-foreground">
            %{tierPct}
          </span>
        </div>

        <div className="mt-3 space-y-2">
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-primary via-warning to-primary"
              initial={{ width: 0 }}
              whileInView={{ width: `${tierPct}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
          <p className="text-right font-mono text-[11px] text-muted-foreground">
            Sonraki seviye: {bp.xp.toLocaleString("tr-TR")}/
            {bp.xpForNext.toLocaleString("tr-TR")} XP ({xpPct}%)
          </p>
        </div>

        <Button asChild size="sm" className="group mt-4 w-full">
          <Link href="/battle-pass">
            Ödülleri Gör
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
