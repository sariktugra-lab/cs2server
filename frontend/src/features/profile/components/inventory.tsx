"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { staggerContainer, staggerItem } from "@/features/home/motion";
import type { InventoryItem, ItemRarity, PlayerProfile } from "../types";

/** Rarity → CS-style accent (border glow + gradient swatch). */
const rarityStyles: Record<ItemRarity, { ring: string; swatch: string; label: string }> = {
  consumer: { ring: "ring-slate-400/40", swatch: "from-slate-400/40 to-slate-600/10", label: "Tüketici" },
  milspec: { ring: "ring-sky-500/40", swatch: "from-sky-500/40 to-indigo-700/10", label: "Mil-Spec" },
  restricted: { ring: "ring-violet-500/40", swatch: "from-violet-500/40 to-purple-700/10", label: "Kısıtlı" },
  classified: { ring: "ring-fuchsia-500/40", swatch: "from-fuchsia-500/40 to-pink-700/10", label: "Sınıflandırılmış" },
  covert: { ring: "ring-rose-500/45", swatch: "from-rose-500/45 to-red-700/10", label: "Gizli" },
  rare: { ring: "ring-amber-400/50", swatch: "from-amber-400/45 to-yellow-600/10", label: "Olağanüstü" },
};

export function Inventory({ profile }: { profile: PlayerProfile }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
    >
      {profile.inventory.map((item) => (
        <ItemTile key={item.id} item={item} />
      ))}
    </motion.div>
  );
}

function ItemTile({ item }: { item: InventoryItem }) {
  const style = rarityStyles[item.rarity];
  return (
    <motion.div
      variants={staggerItem}
      className={cn(
        "glass-card glass-hover relative flex flex-col gap-2 overflow-hidden p-3 ring-1",
        style.ring,
      )}
    >
      {item.equipped && (
        <span className="absolute right-2 top-2 z-10 text-primary">
          <CheckCircle2 className="size-4" />
        </span>
      )}

      {/* Skin swatch placeholder */}
      <div
        className={cn(
          "relative grid aspect-[16/10] place-items-center rounded-lg bg-gradient-to-br",
          style.swatch,
        )}
      >
        <div className="absolute inset-0 bg-grid opacity-30" />
        {item.statTrak && (
          <Badge className="absolute left-2 top-2 bg-orange-600/80 text-[10px] text-white">
            StatTrak™
          </Badge>
        )}
        <span className="relative font-mono text-xs font-bold text-white/80">
          {item.weapon}
        </span>
      </div>

      <div className="min-w-0">
        <p className="truncate text-sm font-semibold">{item.name}</p>
        <p className="truncate text-[11px] text-muted-foreground">
          {style.label}
          {item.float !== undefined && (
            <span className="font-mono"> · {item.float.toFixed(3)}</span>
          )}
        </p>
      </div>

      <p className="font-mono text-sm font-bold text-primary">
        ₺{item.price.toLocaleString("tr-TR")}
      </p>
    </motion.div>
  );
}
