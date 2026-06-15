"use client";

import { AnimatePresence, motion } from "framer-motion";
import { LogIn, LogOut, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ConnectionEvent } from "../types";

const timeFmt = new Intl.DateTimeFormat("tr-TR", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

export function RecentConnections({ events }: { events: ConnectionEvent[] }) {
  return (
    <div className="glass-card flex flex-col p-5">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        <UserRound className="size-4 text-primary" />
        Son Bağlanan Oyuncular
      </h3>

      <ul className="flex flex-col gap-1.5">
        <AnimatePresence initial={false}>
          {events.map((e) => {
            const joined = e.action === "connected";
            return (
              <motion.li
                key={e.id}
                layout
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-3 rounded-lg bg-background/40 p-2"
              >
                <span
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br text-[10px] font-bold text-white",
                    e.avatarColor,
                  )}
                >
                  {e.name.slice(0, 2).toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{e.name}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {timeFmt.format(new Date(e.ts))} · {e.ping}ms
                  </p>
                </div>
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold",
                    joined
                      ? "bg-success/15 text-success"
                      : "bg-muted text-muted-foreground",
                  )}
                >
                  {joined ? <LogIn className="size-3" /> : <LogOut className="size-3" />}
                  {joined ? "Giriş" : "Çıkış"}
                </span>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </div>
  );
}
