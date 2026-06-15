"use client";

import { motion } from "framer-motion";
import { Check, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { staggerItem } from "@/features/home/motion";
import { CATEGORY_META, RARITY_META } from "../constants";
import type { StoreItem } from "../types";
import { ItemPreview } from "./item-preview";
import { CoinValue } from "./coin-value";

const tagTone: Record<NonNullable<StoreItem["tag"]>, string> = {
  Yeni: "bg-emerald-500/90 text-white",
  Popüler: "bg-primary text-primary-foreground",
  İndirim: "bg-rose-500/90 text-white",
  Sınırlı: "bg-violet-500/90 text-white",
};

interface StoreItemCardProps {
  item: StoreItem;
  active: boolean;
  owned: boolean;
  quantity: number;
  onBuy: (item: StoreItem) => void;
}

export function StoreItemCard({
  item,
  active,
  owned,
  quantity,
  onBuy,
}: StoreItemCardProps) {
  const cat = CATEGORY_META[item.category];
  const rarity = RARITY_META[item.rarity];
  const Icon = cat.icon;
  const discounted = item.discountPct
    ? Math.round(item.price * (1 - item.discountPct / 100))
    : item.price;

  return (
    <motion.div
      variants={staggerItem}
      className={cn(
        "glass-card glass-hover relative flex flex-col gap-3 p-3.5",
        !active && "opacity-60",
      )}
    >
      {/* Tag */}
      {item.tag && (
        <span
          className={cn(
            "absolute right-3 top-3 z-10 rounded-full px-2 py-0.5 text-[10px] font-bold",
            tagTone[item.tag],
          )}
        >
          {item.tag}
        </span>
      )}

      <ItemPreview item={item} className="aspect-[4/3] w-full" />

      <div className="flex items-center gap-1.5">
        <Icon className={cn("size-3.5", cat.accent)} />
        <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          {cat.label}
        </span>
        <span className={cn("ml-auto text-[11px] font-semibold", rarity.text)}>
          {rarity.label}
        </span>
      </div>

      <div className="min-h-[2.5rem]">
        <h3 className="truncate font-semibold leading-tight">{item.name}</h3>
        <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
          {item.description}
        </p>
      </div>

      <div className="mt-auto flex items-center justify-between gap-2">
        <div className="flex flex-col">
          {item.discountPct && (
            <span className="font-mono text-[11px] text-muted-foreground line-through">
              {item.price.toLocaleString("tr-TR")}
            </span>
          )}
          <CoinValue value={discounted} className="text-base font-black" />
        </div>

        {!active ? (
          <Button size="sm" variant="outline" disabled>
            Satışta değil
          </Button>
        ) : owned ? (
          <Button size="sm" variant="outline" className="gap-1.5" onClick={() => onBuy(item)}>
            <Check className="size-4 text-success" />
            {quantity > 1 ? `${quantity}x` : "Sahipsin"}
          </Button>
        ) : (
          <Button size="sm" className="gap-1.5" onClick={() => onBuy(item)}>
            <ShoppingCart className="size-4" />
            Satın Al
          </Button>
        )}
      </div>
    </motion.div>
  );
}
