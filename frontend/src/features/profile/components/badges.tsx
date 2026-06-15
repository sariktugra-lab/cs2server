"use client";

import { motion } from "framer-motion";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { staggerContainer, staggerItem } from "@/features/home/motion";
import type { PlayerProfile } from "../types";

export function Badges({ profile }: { profile: PlayerProfile }) {
  return (
    <TooltipProvider>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="grid grid-cols-3 gap-3 sm:grid-cols-6 lg:grid-cols-3"
      >
        {profile.badges.map((badge) => {
        const Icon = badge.icon;
        return (
          <Tooltip key={badge.id}>
            <TooltipTrigger asChild>
              <motion.div
                variants={staggerItem}
                className="glass-card glass-hover flex aspect-square cursor-default flex-col items-center justify-center gap-1.5 p-3"
              >
                <span
                  className={cn(
                    "grid size-11 place-items-center rounded-full bg-background/50 ring-1",
                    badge.tone,
                  )}
                >
                  <Icon className="size-5.5" />
                </span>
                <span className="line-clamp-1 text-center text-[10px] font-medium text-muted-foreground">
                  {badge.name}
                </span>
              </motion.div>
            </TooltipTrigger>
            <TooltipContent>
              <p className="font-semibold">{badge.name}</p>
              <p className="text-xs text-muted-foreground">
                {badge.description}
              </p>
            </TooltipContent>
          </Tooltip>
          );
        })}
      </motion.div>
    </TooltipProvider>
  );
}
