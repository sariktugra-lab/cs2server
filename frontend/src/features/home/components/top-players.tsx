"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Crown, Minus, TrendingDown, TrendingUp } from "lucide-react";
import { Section, SectionHeading } from "@/components/common/section";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { TOP_PLAYERS } from "../data";
import { staggerContainer, staggerItem } from "../motion";
import type { TopPlayer } from "../types";

const rankBadge: Record<number, string> = {
  1: "bg-gradient-to-br from-amber-300 to-amber-600 text-amber-950",
  2: "bg-gradient-to-br from-slate-200 to-slate-400 text-slate-900",
  3: "bg-gradient-to-br from-orange-300 to-orange-700 text-orange-950",
};

const trendIcon = {
  up: <TrendingUp className="size-3.5 text-success" />,
  down: <TrendingDown className="size-3.5 text-destructive" />,
  same: <Minus className="size-3.5 text-muted-foreground" />,
};

export function TopPlayers() {
  return (
    <Section>
      <div className="mb-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          align="left"
          eyebrow="Sıralama"
          title="Top Oyuncular"
          description="Sezon 1'in en iyi 5 nişancısı. ELO tabanlı küresel liderlik tablosu."
          className="mb-0"
        />
        <Button asChild variant="outline" className="group shrink-0">
          <Link href="/leaderboard">
            Tüm Sıralama
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>

      <motion.ul
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="flex flex-col gap-3"
      >
        {TOP_PLAYERS.map((player) => (
          <PlayerRow key={player.id} player={player} />
        ))}
      </motion.ul>
    </Section>
  );
}

function PlayerRow({ player }: { player: TopPlayer }) {
  const initials = player.username.slice(0, 2).toUpperCase();
  return (
    <motion.li
      variants={staggerItem}
      className="glass-card glass-hover flex items-center gap-4 p-4 sm:gap-5"
    >
      <span
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-lg text-sm font-black tabular-nums",
          rankBadge[player.rank] ?? "bg-muted text-muted-foreground",
        )}
      >
        {player.rank <= 3 ? <Crown className="size-4" /> : player.rank}
      </span>

      <span
        className={cn(
          "grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br text-sm font-bold text-white ring-2 ring-white/10",
          player.avatarColor,
        )}
      >
        {initials}
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold">{player.username}</p>
        <p className="truncate text-xs text-muted-foreground">{player.tier}</p>
      </div>

      <div className="hidden text-center sm:block">
        <p className="font-mono text-sm font-bold tabular-nums">{player.kd}</p>
        <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
          K/D
        </p>
      </div>

      <div className="hidden text-center sm:block">
        <p className="font-mono text-sm font-bold tabular-nums">
          {player.winRate}%
        </p>
        <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
          Galibiyet
        </p>
      </div>

      <div className="flex items-center gap-2 text-right">
        <div>
          <p className="font-mono text-base font-black tabular-nums text-gradient">
            {player.elo.toLocaleString("tr-TR")}
          </p>
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
            ELO
          </p>
        </div>
        {trendIcon[player.trend]}
      </div>
    </motion.li>
  );
}
