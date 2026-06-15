"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Cpu,
  Gauge,
  type LucideIcon,
  Map as MapIcon,
  MemoryStick,
  Swords,
  Timer,
  Users,
  Zap,
} from "lucide-react";
import { LineChart } from "@/features/profile/components/charts/line-chart";
import { RadialProgress } from "@/features/profile/components/charts/radial-progress";
import { cn } from "@/lib/utils";
import type { HistoryPoint, ServerLiveState } from "../types";

function formatUptime(sec: number): string {
  const d = Math.floor(sec / 86400);
  const h = Math.floor((sec % 86400) / 3600);
  const m = Math.floor((sec % 3600) / 60);
  if (d > 0) return `${d}g ${h}s ${m}d`;
  return `${h}s ${m}d`;
}

const pingTone = (p: number) =>
  p < 20 ? "text-success" : p < 35 ? "text-warning" : "text-destructive";
const loadTone = (v: number) =>
  v < 60 ? "text-success" : v < 80 ? "text-warning" : "text-destructive";

export function MetricsGrid({
  live,
  history,
}: {
  live: ServerLiveState;
  history: HistoryPoint[];
}) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {/* Players */}
      <StatCard icon={Users} label="Oyuncu" accent="text-primary">
        <Value text={`${live.players}/${live.maxPlayers}`} />
        <Spark data={history.map((h) => h.players)} className="text-primary" />
      </StatCard>

      {/* Map */}
      <StatCard icon={MapIcon} label="Harita" accent="text-sky-400">
        <Value text={live.map} mono />
        <p className="text-xs text-muted-foreground">{live.gameMode}</p>
      </StatCard>

      {/* Score */}
      <StatCard icon={Swords} label="Skor" accent="text-rose-400">
        <div className="flex items-baseline gap-2 font-mono text-2xl font-black">
          <span className="text-sky-400">{live.scoreCT}</span>
          <span className="text-sm text-muted-foreground">CT : T</span>
          <span className="text-amber-400">{live.scoreT}</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Round {live.round.number}/{live.round.maxRounds}
        </p>
      </StatCard>

      {/* Ping */}
      <StatCard icon={Gauge} label="Ping" accent={pingTone(live.ping)}>
        <Value text={`${live.ping}ms`} className={pingTone(live.ping)} />
        <Spark data={history.map((h) => h.ping)} className={pingTone(live.ping)} />
      </StatCard>

      {/* FPS */}
      <StatCard icon={Activity} label="Sunucu FPS" accent="text-emerald-400">
        <Value text={String(live.fps)} className="text-emerald-400" />
        <Spark data={history.map((h) => h.fps)} className="text-emerald-400" />
      </StatCard>

      {/* Tickrate */}
      <StatCard icon={Zap} label="Tickrate" accent="text-violet-400">
        <Value text={String(live.tickrate)} className="text-violet-400" />
        <p className="text-xs text-muted-foreground">tick/sn</p>
      </StatCard>

      {/* CPU gauge */}
      <GaugeCard
        icon={Cpu}
        label="CPU"
        value={live.cpu}
        sub={`${live.cpu}%`}
        tone={loadTone(live.cpu)}
      />

      {/* RAM gauge */}
      <GaugeCard
        icon={MemoryStick}
        label="RAM"
        value={live.ram}
        sub={`${live.ramUsedGB}/${live.ramTotalGB} GB`}
        tone={loadTone(live.ram)}
      />

      {/* Uptime (spans on small) */}
      <StatCard icon={Timer} label="Uptime" accent="text-cyan-400" className="col-span-2 lg:col-span-4">
        <Value text={formatUptime(live.uptimeSec)} className="text-cyan-400" />
        <p className="text-xs text-muted-foreground">Kesintisiz çalışma süresi</p>
      </StatCard>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  accent,
  className,
  children,
}: {
  icon: LucideIcon;
  label: string;
  accent: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("glass-card glass-hover flex flex-col gap-2 p-4", className)}>
      <span className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
        <Icon className={cn("size-3.5", accent)} />
        {label}
      </span>
      {children}
    </div>
  );
}

function Value({
  text,
  className,
  mono,
}: {
  text: string;
  className?: string;
  mono?: boolean;
}) {
  return (
    <motion.span
      key={text}
      initial={{ opacity: 0.5, y: 3 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={cn(
        "block truncate text-2xl font-black tabular-nums",
        mono && "font-mono text-xl",
        className,
      )}
    >
      {text}
    </motion.span>
  );
}

function Spark({ data, className }: { data: number[]; className?: string }) {
  return (
    <div className={cn("mt-auto", className)}>
      <LineChart data={data.length > 1 ? data : [...data, ...data]} height={32} strokeWidth={1.5} />
    </div>
  );
}

function GaugeCard({
  icon: Icon,
  label,
  value,
  sub,
  tone,
}: {
  icon: LucideIcon;
  label: string;
  value: number;
  sub: string;
  tone: string;
}) {
  return (
    <div className="glass-card glass-hover flex items-center gap-3 p-4">
      <div className={tone}>
        <RadialProgress value={value} size={72} strokeWidth={7} label={`${value}%`} />
      </div>
      <div>
        <span className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          <Icon className={cn("size-3.5", tone)} />
          {label}
        </span>
        <p className="mt-1 font-mono text-sm font-semibold">{sub}</p>
      </div>
    </div>
  );
}
