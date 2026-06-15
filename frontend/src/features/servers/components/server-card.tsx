"use client";

import { MapPin, Signal, Users, Copy, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { GlassCard } from "@/components/common/glass-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { GameServer } from "../types";

const statusStyles: Record<GameServer["status"], string> = {
  online: "bg-success/15 text-success ring-success/30",
  full: "bg-warning/15 text-warning ring-warning/30",
  maintenance: "bg-muted text-muted-foreground ring-border",
  offline: "bg-destructive/15 text-destructive ring-destructive/30",
};

const statusLabel: Record<GameServer["status"], string> = {
  online: "Çevrimiçi",
  full: "Dolu",
  maintenance: "Bakımda",
  offline: "Çevrimdışı",
};

export function ServerCard({ server }: { server: GameServer }) {
  const [copied, setCopied] = useState(false);

  const copyIp = async () => {
    await navigator.clipboard.writeText(server.ip);
    setCopied(true);
    toast.success("Sunucu IP kopyalandı", { description: server.ip });
    setTimeout(() => setCopied(false), 1500);
  };

  const fillPct = Math.round((server.players / server.maxPlayers) * 100) || 0;

  return (
    <GlassCard interactive className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-semibold">{server.name}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="size-3.5" />
            {server.map}
            <span className="text-border">•</span>
            {server.region}
          </p>
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1",
            statusStyles[server.status],
          )}
        >
          <Signal className="size-3" />
          {statusLabel[server.status]}
        </span>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Users className="size-3.5" />
            {server.players}/{server.maxPlayers} oyuncu
          </span>
          <Badge variant="secondary" className="font-medium">
            {server.gameMode}
          </Badge>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-warning transition-all"
            style={{ width: `${fillPct}%` }}
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          size="sm"
          className="flex-1"
          disabled={server.status === "maintenance"}
        >
          Bağlan
        </Button>
        <Button size="sm" variant="outline" onClick={copyIp} aria-label="IP kopyala">
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
        </Button>
      </div>
    </GlassCard>
  );
}
