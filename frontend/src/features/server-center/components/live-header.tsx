"use client";

import { motion } from "framer-motion";
import {
  ChevronDown,
  Pause,
  Play,
  Radio,
  Server,
  Wifi,
  WifiOff,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ServerMeta } from "../constants";
import type { DataSource, ServerLiveState } from "../types";

interface LiveHeaderProps {
  live: ServerLiveState;
  servers: ServerMeta[];
  serverId: string;
  onServer: (id: string) => void;
  source: DataSource;
  autoRefresh: boolean;
  onAutoRefresh: (v: boolean) => void;
}

const sourceMeta: Record<
  DataSource,
  { label: string; tone: string; dot: string; icon: typeof Wifi }
> = {
  socket: { label: "Canlı · Socket.io", tone: "text-success", dot: "bg-success", icon: Wifi },
  simulation: { label: "Canlı · Simülasyon", tone: "text-amber-400", dot: "bg-amber-400", icon: Radio },
  connecting: { label: "Bağlanıyor…", tone: "text-muted-foreground", dot: "bg-muted-foreground", icon: Wifi },
  paused: { label: "Duraklatıldı", tone: "text-muted-foreground", dot: "bg-muted-foreground", icon: WifiOff },
};

export function LiveHeader({
  live,
  servers,
  serverId,
  onServer,
  source,
  autoRefresh,
  onAutoRefresh,
}: LiveHeaderProps) {
  const meta = sourceMeta[source];
  const SourceIcon = meta.icon;
  const live2 = source === "socket" || source === "simulation";

  return (
    <div className="glass-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <div className="flex items-center gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary/12 ring-1 ring-primary/25">
          <Server className="size-6 text-primary" />
        </span>
        <div className="min-w-0">
          {/* Server selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="group flex items-center gap-2 text-left">
                <h1 className="truncate text-xl font-black tracking-tight sm:text-2xl">
                  {live.name}
                </h1>
                <ChevronDown className="size-5 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-64">
              <DropdownMenuLabel>Sunucu Seç</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup value={serverId} onValueChange={onServer}>
                {servers.map((s) => (
                  <DropdownMenuRadioItem key={s.id} value={s.id}>
                    <span className="flex flex-col">
                      <span>{s.name}</span>
                      <span className="text-[11px] text-muted-foreground">
                        {s.region} · {s.gameMode}
                      </span>
                    </span>
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            <span className="font-mono">{live.ip}</span>
            <span className="text-border">•</span>
            <Badge variant="secondary" className="font-medium">
              {live.gameMode}
            </Badge>
            <span className="text-border">•</span>
            {live.region}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Connection status */}
        <span
          className={cn(
            "inline-flex items-center gap-2 rounded-full glass px-3 py-2 text-xs font-semibold",
            meta.tone,
          )}
        >
          <span className="relative flex size-2.5">
            {live2 && (
              <motion.span
                className={cn("absolute inline-flex size-full rounded-full", meta.dot)}
                animate={{ opacity: [0.7, 0], scale: [1, 2] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              />
            )}
            <span className={cn("relative inline-flex size-2.5 rounded-full", meta.dot)} />
          </span>
          <SourceIcon className="size-3.5" />
          <span className="hidden sm:inline">{meta.label}</span>
        </span>

        {/* Auto-refresh */}
        <Button
          variant={autoRefresh ? "default" : "outline"}
          onClick={() => onAutoRefresh(!autoRefresh)}
          className={cn("gap-2", autoRefresh && "shadow-glow")}
          aria-pressed={autoRefresh}
        >
          {autoRefresh ? <Pause className="size-4" /> : <Play className="size-4" />}
          <span className="hidden sm:inline">
            {autoRefresh ? "Otomatik Yenileme" : "Duraklatıldı"}
          </span>
        </Button>
      </div>
    </div>
  );
}
