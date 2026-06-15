"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Bot,
  Box,
  Coins,
  Database,
  DoorOpen,
  LifeBuoy,
  Server,
  ShieldAlert,
  Swords,
  Ticket,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";
import { LineChart } from "@/features/profile/components/charts/line-chart";
import { RadialProgress } from "@/features/profile/components/charts/radial-progress";
import { staggerContainer } from "@/features/home/motion";
import { cn } from "@/lib/utils";
import { useMounted } from "@/hooks/use-mounted";
import { AI_ALERTS, DASHBOARD, MOD_ALERTS, RECENT_PURCHASES } from "../data";
import { StatCard } from "./stat-card";

const compact = (n: number) =>
  n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(1)}K` : `${n}`;
const tl = (n: number) => n.toLocaleString("tr-TR");

const timeFmt = new Intl.DateTimeFormat("tr-TR", { hour: "2-digit", minute: "2-digit" });

export function Dashboard() {
  const mounted = useMounted();
  const [d, setD] = useState(DASHBOARD);

  useEffect(() => {
    const id = setInterval(() => {
      setD((p) => ({
        ...p,
        playersOnline: Math.max(800, p.playersOnline + Math.round((Math.random() - 0.45) * 18)),
        dailyLogins: p.dailyLogins + Math.round(Math.random() * 6),
        casesOpened: p.casesOpened + (Math.random() > 0.6 ? 1 : 0),
        newRegistrations: p.newRegistrations + (Math.random() > 0.8 ? 1 : 0),
        coinSupply: p.coinSupply + Math.round((Math.random() - 0.4) * 4000),
        revenueToday: p.revenueToday + (Math.random() > 0.7 ? Math.round(Math.random() * 400) : 0),
        health: { ...p.health, cpu: clamp(p.health.cpu + (Math.random() - 0.5) * 6), ram: clamp(p.health.ram + (Math.random() - 0.5) * 4) },
      }));
    }, 2500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="space-y-6">
      {/* Primary stats */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 gap-3 lg:grid-cols-4 xl:grid-cols-5"
      >
        <StatCard icon={Users} label="Anlık Oyuncu" value={tl(d.playersOnline)} accent="text-primary" live={mounted} delta={4} />
        <StatCard icon={Server} label="Aktif Sunucu" value={`${d.activeServers}`} accent="text-emerald-400" sub="3 bölge" />
        <StatCard icon={DoorOpen} label="Günlük Giriş" value={tl(d.dailyLogins)} accent="text-sky-400" delta={9} />
        <StatCard icon={UserPlus} label="Yeni Kayıt" value={tl(d.newRegistrations)} accent="text-fuchsia-400" delta={12} />
        <StatCard icon={Coins} label="Coin Arzı" value={compact(d.coinSupply)} accent="text-amber-400" sub="dolaşımdaki" />
        <StatCard icon={Box} label="Açılan Kasa" value={tl(d.casesOpened)} accent="text-orange-400" live={mounted} />
        <StatCard icon={Swords} label="Aktif Turnuva" value={`${d.activeTournaments}`} accent="text-rose-400" />
        <StatCard icon={Ticket} label="Battle Pass" value={compact(d.battlePassActiveUsers)} accent="text-violet-400" sub={`Sezon ${d.battlePassSeason}`} />
        <StatCard icon={LifeBuoy} label="Bekleyen Destek" value={`${d.pendingSupport}`} accent="text-teal-400" />
        <StatCard icon={TrendingUp} label="Gelir (bugün)" value={`₺${tl(d.revenueToday)}`} accent="text-success" delta={6} />
      </motion.div>

      {/* Health + trend + alerts */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* System health */}
        <div className="glass-card p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Sistem Sağlığı
          </h3>
          <div className="flex items-center justify-around">
            <div className={loadTone(d.health.cpu)}>
              <RadialProgress value={Math.round(d.health.cpu)} size={92} strokeWidth={8} label={`${Math.round(d.health.cpu)}%`} sublabel="CPU" />
            </div>
            <div className={loadTone(d.health.ram)}>
              <RadialProgress value={Math.round(d.health.ram)} size={92} strokeWidth={8} label={`${Math.round(d.health.ram)}%`} sublabel="RAM" />
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
            <HealthPill icon={Database} label="Redis" ok={d.health.redis === "online"} />
            <HealthPill icon={Database} label="PostgreSQL" ok={d.health.db === "online"} />
            <div className="rounded-lg bg-background/40 p-2 ring-1 ring-border">
              <p className="font-mono text-sm font-bold text-success">{d.health.latencyMs}ms</p>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Gecikme</p>
            </div>
          </div>
        </div>

        {/* Player trend */}
        <div className="glass-card p-5 lg:col-span-2">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Oyuncu Trendi (24s)
            </h3>
            <span className="font-mono text-sm font-bold text-primary">{tl(d.playersOnline)} çevrimiçi</span>
          </div>
          <div className="text-primary">
            <LineChart data={d.playersTrend} height={150} />
          </div>
        </div>
      </div>

      {/* Alerts + purchases */}
      <div className="grid gap-6 lg:grid-cols-3">
        <AlertList
          title="AI Uyarıları"
          icon={Bot}
          accent="text-fuchsia-400"
          items={AI_ALERTS.map((a) => ({
            id: a.id,
            title: a.title,
            detail: a.detail,
            ts: a.ts,
            level: a.level,
          }))}
        />
        <AlertList
          title="Moderasyon Uyarıları"
          icon={ShieldAlert}
          accent="text-orange-400"
          items={MOD_ALERTS.map((m) => ({ id: m.id, title: m.title, detail: m.detail, ts: m.ts }))}
        />

        {/* Recent purchases */}
        <div className="glass-card p-5">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <Coins className="size-4 text-amber-400" /> Son Satın Almalar
          </h3>
          <ul className="space-y-2.5">
            {RECENT_PURCHASES.map((p) => (
              <li key={p.id} className="flex items-center gap-2.5 text-sm">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-background/50 text-amber-400 ring-1 ring-border">
                  <Coins className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{p.item}</p>
                  <p className="text-[11px] text-muted-foreground">@{p.user}</p>
                </div>
                <span className="shrink-0 font-mono text-xs font-bold text-amber-400">
                  ₺{tl(p.amount)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

const clamp = (v: number) => Math.max(8, Math.min(96, v));
const loadTone = (v: number) =>
  v < 60 ? "text-success" : v < 80 ? "text-warning" : "text-destructive";

function HealthPill({ icon: Icon, label, ok }: { icon: typeof Database; label: string; ok: boolean }) {
  return (
    <div className="rounded-lg bg-background/40 p-2 ring-1 ring-border">
      <Icon className={cn("mx-auto size-4", ok ? "text-success" : "text-destructive")} />
      <p className={cn("mt-1 text-[11px] font-semibold", ok ? "text-success" : "text-destructive")}>
        {ok ? "Online" : "Offline"}
      </p>
      <p className="text-[10px] text-muted-foreground">{label}</p>
    </div>
  );
}

const levelTone: Record<string, string> = {
  high: "bg-destructive/15 text-destructive",
  medium: "bg-warning/15 text-warning",
  low: "bg-sky-500/15 text-sky-400",
};

function AlertList({
  title,
  icon: Icon,
  accent,
  items,
}: {
  title: string;
  icon: typeof Bot;
  accent: string;
  items: { id: string; title: string; detail: string; ts: number; level?: string }[];
}) {
  return (
    <div className="glass-card p-5">
      <h3 className={cn("mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider")}>
        <Icon className={cn("size-4", accent)} />
        <span className="text-muted-foreground">{title}</span>
      </h3>
      <ul className="space-y-2.5">
        {items.map((a) => (
          <li key={a.id} className="flex items-start gap-2.5">
            <span className={cn("mt-0.5 grid size-6 shrink-0 place-items-center rounded-md", a.level ? levelTone[a.level] : "bg-muted text-muted-foreground")}>
              <AlertTriangle className="size-3.5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{a.title}</p>
              <p className="truncate text-[11px] text-muted-foreground">{a.detail}</p>
            </div>
            <span className="shrink-0 text-[10px] text-muted-foreground">{timeFmt.format(new Date(a.ts))}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
