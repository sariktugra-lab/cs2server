"use client";

import { motion } from "framer-motion";
import { toast } from "sonner";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { staggerContainer, staggerItem } from "@/features/home/motion";
import type { AdminModule } from "../registry";

/**
 * Generic management shell. Renders a module's declared sub-features as
 * actionable cards. New modules added to the registry get this screen for free
 * — the panel auto-expands without any extra wiring.
 */
export function ModuleScreen({ module }: { module: AdminModule }) {
  const Icon = module.icon;
  const sections = module.sections ?? [];

  return (
    <div className="space-y-6">
      <div className="glass-card flex items-center gap-4 p-5">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary/12 ring-1 ring-primary/25">
          <Icon className="size-6 text-primary" />
        </span>
        <div>
          <h2 className="text-lg font-black">{module.title}</h2>
          <p className="text-sm text-muted-foreground">{module.description}</p>
        </div>
        <Button className="ml-auto gap-1.5" onClick={() => toast.info("Demo: bu işlem backend bağlandığında aktifleşir.")}>
          <Sparkles className="size-4" /> Hızlı İşlem
        </Button>
      </div>

      {sections.length > 0 ? (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {sections.map((s) => (
            <motion.button
              key={s.title}
              variants={staggerItem}
              onClick={() => toast.success(`${s.title} paneli açılıyor (demo)`) }
              className="glass-card glass-hover group flex flex-col items-start gap-2 p-5 text-left"
            >
              <span className="grid size-10 place-items-center rounded-xl bg-background/50 ring-1 ring-border">
                <Icon className="size-5 text-primary" />
              </span>
              <h3 className="font-semibold">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
              <span className="mt-auto inline-flex items-center gap-1 pt-2 text-xs font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                Yönet <ArrowRight className="size-3.5" />
              </span>
            </motion.button>
          ))}
        </motion.div>
      ) : (
        <div className="glass-card p-12 text-center text-sm text-muted-foreground">
          Bu modül için yönetim ekranı yakında.
        </div>
      )}
    </div>
  );
}
