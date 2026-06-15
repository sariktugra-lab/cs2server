"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Crosshair, Skull } from "lucide-react";
import { cn } from "@/lib/utils";
import { weaponLabel } from "../constants";
import type { KillFeedEntry, Team } from "../types";

const teamColor: Record<Team, string> = {
  CT: "text-sky-400",
  T: "text-amber-400",
};

export function KillFeed({ entries }: { entries: KillFeedEntry[] }) {
  return (
    <div className="glass-card flex flex-col p-5">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        <Skull className="size-4 text-rose-400" />
        Kill Feed
      </h3>

      <ul className="flex flex-col gap-1.5">
        <AnimatePresence initial={false}>
          {entries.map((k) => (
            <motion.li
              key={k.id}
              layout
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex items-center justify-end gap-2 rounded-lg bg-background/40 px-2.5 py-1.5 text-sm"
            >
              <span className={cn("truncate font-semibold", teamColor[k.killerTeam])}>
                {k.killer}
              </span>
              <span className="flex shrink-0 items-center gap-1 text-muted-foreground">
                {k.headshot && <Crosshair className="size-3.5 text-rose-400" />}
                <span className="font-mono text-[11px]">{weaponLabel(k.weapon)}</span>
              </span>
              <span className={cn("truncate font-semibold", teamColor[k.victimTeam])}>
                {k.victim}
              </span>
            </motion.li>
          ))}
        </AnimatePresence>
        {entries.length === 0 && (
          <li className="py-6 text-center text-xs text-muted-foreground">
            Henüz kill yok.
          </li>
        )}
      </ul>
    </div>
  );
}
