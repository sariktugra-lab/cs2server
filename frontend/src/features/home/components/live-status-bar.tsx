"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Gauge, MapPin, Radio, Users } from "lucide-react";
import { Container } from "@/components/common/container";
import { cn } from "@/lib/utils";
import { LIVE_MATCH_SEED } from "../data";
import type { LiveMatch } from "../types";

/**
 * Live status strip — featured match score, online players, current map and
 * server ping. Simulates a realtime feed with timers so the page feels alive
 * without a backend. To go live, subscribe to `getSocket()` events here and
 * replace the interval with `socket.on("match:update", setMatch)`.
 */
export function LiveStatusBar() {
  const [match, setMatch] = useState<LiveMatch>(LIVE_MATCH_SEED);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) return;

    const id = setInterval(() => {
      setMatch((prev) => {
        const scoringTeam = Math.random() > 0.5 ? "A" : "B";
        const advanceRound = Math.random() > 0.55;
        return {
          ...prev,
          scoreA:
            advanceRound && scoringTeam === "A" ? prev.scoreA + 1 : prev.scoreA,
          scoreB:
            advanceRound && scoringTeam === "B" ? prev.scoreB + 1 : prev.scoreB,
          round: advanceRound ? prev.round + 1 : prev.round,
          ping: Math.max(6, Math.min(48, prev.ping + (Math.random() > 0.5 ? 1 : -1) * 2)),
          players: Math.max(
            900,
            prev.players + Math.round((Math.random() - 0.45) * 14),
          ),
        };
      });
    }, 3200);
    return () => clearInterval(id);
  }, []);

  const pingTone =
    match.ping < 20
      ? "text-success"
      : match.ping < 35
        ? "text-warning"
        : "text-destructive";

  return (
    <Container className="-mt-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-strong grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border/60 md:grid-cols-4"
      >
        {/* Featured live score */}
        <Cell className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-destructive">
            <Radio className="size-3.5 animate-pulse" />
            Canlı Maç
          </div>
          <div className="mt-2 flex items-center justify-between gap-2">
            <span className="truncate text-sm font-medium">{match.teamA}</span>
            <span className="shrink-0 rounded-md bg-background/60 px-2 py-0.5 font-mono text-base font-bold tabular-nums">
              <span className="text-primary">{match.scoreA}</span>
              <span className="mx-1 text-muted-foreground">:</span>
              <span className="text-chart-2">{match.scoreB}</span>
            </span>
            <span className="truncate text-right text-sm font-medium">
              {match.teamB}
            </span>
          </div>
          <div className="mt-1 text-center text-[11px] text-muted-foreground">
            Round {match.round} · {match.mode}
          </div>
        </Cell>

        <Cell>
          <Metric
            icon={<Users className="size-4" />}
            label="Çevrimiçi Oyuncu"
            value={match.players.toLocaleString("tr-TR")}
            tone="text-foreground"
          />
        </Cell>

        <Cell>
          <Metric
            icon={<MapPin className="size-4" />}
            label="Aktif Harita"
            value={match.map}
            tone="text-foreground"
            mono
          />
        </Cell>

        <Cell>
          <Metric
            icon={<Gauge className="size-4" />}
            label="Sunucu Ping"
            value={`${match.ping}ms`}
            tone={pingTone}
            mono
          />
        </Cell>
      </motion.div>
    </Container>
  );
}

function Cell({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("bg-background/20 p-4 sm:p-5", className)}>{children}</div>
  );
}

function Metric({
  icon,
  label,
  value,
  tone,
  mono,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  tone: string;
  mono?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
        {icon}
        {label}
      </span>
      <motion.span
        key={value}
        initial={{ opacity: 0.4, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className={cn(
          "text-lg font-bold sm:text-xl",
          tone,
          mono && "font-mono tabular-nums",
        )}
      >
        {value}
      </motion.span>
    </div>
  );
}
