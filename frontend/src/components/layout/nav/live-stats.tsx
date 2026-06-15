"use client";

import { motion } from "framer-motion";
import { Server, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLiveStats } from "@/hooks/use-live-stats";

export function LiveStats({ className }: { className?: string }) {
  const { players, servers, serversOnline } = useLiveStats();

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="glass flex items-center gap-2 rounded-xl px-3 py-1.5">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-70" />
          <span className="relative inline-flex size-2 rounded-full bg-success" />
        </span>
        <Users className="size-3.5 text-muted-foreground" />
        <motion.span
          key={players}
          initial={{ opacity: 0.5, y: 2 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="font-mono text-xs font-bold tabular-nums"
        >
          {players.toLocaleString("tr-TR")}
        </motion.span>
        <span className="hidden text-[11px] text-muted-foreground xl:inline">çevrimiçi</span>
      </div>

      <div className="glass hidden items-center gap-1.5 rounded-xl px-3 py-1.5 2xl:flex">
        <Server className={cn("size-3.5", serversOnline ? "text-success" : "text-destructive")} />
        <span className="font-mono text-xs font-bold tabular-nums">{servers}</span>
        <span className="text-[11px] text-muted-foreground">sunucu</span>
      </div>
    </div>
  );
}
