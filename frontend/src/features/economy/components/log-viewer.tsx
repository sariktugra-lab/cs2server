"use client";

import { motion } from "framer-motion";
import { ScrollText } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEconomyStore } from "../economy.store";
import type { LogActor, LogLevel } from "../types";

const levelTone: Record<LogLevel, string> = {
  info: "text-sky-400",
  success: "text-emerald-400",
  warn: "text-amber-400",
  admin: "text-fuchsia-400",
};

const actorBadge: Record<LogActor, string> = {
  user: "bg-sky-500/15 text-sky-400",
  admin: "bg-fuchsia-500/15 text-fuchsia-400",
  system: "bg-muted text-muted-foreground",
};

const timeFmt = new Intl.DateTimeFormat("tr-TR", {
  day: "2-digit",
  month: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

export function LogViewer() {
  const logs = useEconomyStore((s) => s.logs);

  return (
    <div className="glass-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          <ScrollText className="size-4" />
          Sistem Logları
        </h3>
        <span className="text-xs text-muted-foreground">
          {logs.length} kayıt
        </span>
      </div>

      <div className="max-h-80 space-y-1 overflow-y-auto rounded-lg bg-background/50 p-3 font-mono text-xs ring-1 ring-border">
        {logs.length === 0 && (
          <p className="py-6 text-center text-muted-foreground">Log yok.</p>
        )}
        {logs.map((l) => (
          <motion.div
            key={l.id}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-start gap-2 border-b border-border/40 py-1.5 last:border-0"
          >
            <span className="shrink-0 text-muted-foreground/70">
              {timeFmt.format(new Date(l.createdAt))}
            </span>
            <span
              className={cn(
                "shrink-0 rounded px-1.5 text-[10px] font-bold uppercase",
                actorBadge[l.actor],
              )}
            >
              {l.actor}
            </span>
            <span className={cn("shrink-0 font-bold", levelTone[l.level])}>
              {l.action}
            </span>
            <span className="min-w-0 flex-1 truncate text-muted-foreground">
              {l.detail}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
