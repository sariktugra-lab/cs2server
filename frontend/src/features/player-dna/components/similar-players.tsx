"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { staggerContainer, staggerItem } from "@/features/home/motion";
import type { SimilarPlayer } from "../types";

export function SimilarPlayers({ players }: { players: SimilarPlayer[] }) {
  return (
    <div className="glass-card p-5">
      <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        <Users className="size-4 text-primary" />
        Benzer Oyuncu Profilleri
      </h3>

      <motion.ul
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="space-y-3"
      >
        {players.map((p) => (
          <motion.li
            key={p.id}
            variants={staggerItem}
            className="glass-hover flex items-center gap-3 rounded-xl bg-background/40 p-3 ring-1 ring-border"
          >
            <span
              className={cn(
                "grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-xs font-bold text-white ring-2 ring-white/10",
                p.avatarColor,
              )}
            >
              {p.name.slice(0, 2).toUpperCase()}
            </span>

            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1 truncate text-sm font-semibold">
                {p.name}
                {p.pro && <BadgeCheck className="size-3.5 shrink-0 text-primary" />}
              </p>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-primary/60 to-primary"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${p.match}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              </div>
            </div>

            <div className="text-right">
              <p className="font-mono text-lg font-black text-gradient">%{p.match}</p>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                uyum
              </p>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
