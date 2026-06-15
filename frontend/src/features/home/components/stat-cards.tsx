"use client";

import { motion } from "framer-motion";
import { Banknote, Server, Swords, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/common/container";
import { AnimatedCounter } from "./animated-counter";
import { staggerContainer, staggerItem } from "../motion";

interface StatCard {
  icon: LucideIcon;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  accent: string;
}

const STATS: StatCard[] = [
  { icon: Users, value: 120, suffix: "K+", label: "Aktif Oyuncu", accent: "text-primary" },
  { icon: Swords, value: 850, suffix: "+", label: "Günlük Maç", accent: "text-chart-2" },
  { icon: Server, value: 64, label: "Topluluk Sunucusu", accent: "text-chart-3" },
  { icon: Banknote, value: 250, prefix: "₺", suffix: "K", label: "Toplam Ödül Havuzu", accent: "text-chart-4" },
];

/** Animated statistic cards with count-up numbers and iconography. */
export function StatCards() {
  return (
    <Container>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-2 gap-4 lg:grid-cols-4"
      >
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              variants={staggerItem}
              className="glass-card glass-hover group flex flex-col gap-3 p-6"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-primary/10 ring-1 ring-primary/20 transition-colors group-hover:bg-primary/15">
                <Icon className={`size-5.5 ${stat.accent}`} />
              </span>
              <div>
                <div className="text-3xl font-black text-gradient sm:text-4xl">
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                </div>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </Container>
  );
}
