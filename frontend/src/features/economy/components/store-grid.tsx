"use client";

import { useMemo, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { LayoutGrid, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { staggerContainer } from "@/features/home/motion";
import { useEconomyStore, CATALOG_ITEMS } from "../economy.store";
import { CATEGORY_META, CATEGORY_ORDER } from "../constants";
import type { ItemCategory, StoreItem } from "../types";
import { StoreItemCard } from "./store-item-card";
import { PurchaseDialog } from "./purchase-dialog";

type CatFilter = "all" | ItemCategory;

export function StoreGrid() {
  const inventory = useEconomyStore((s) => s.inventory);
  const isItemActive = useEconomyStore((s) => s.isItemActive);
  const ownedQuantity = useEconomyStore((s) => s.ownedQuantity);

  const [cat, setCat] = useState<CatFilter>("all");
  const [search, setSearch] = useState("");
  const [buyItem, setBuyItem] = useState<StoreItem | null>(null);
  const [buyOpen, setBuyOpen] = useState(false);

  const ownedIds = useMemo(
    () => new Set(inventory.map((o) => o.itemId)),
    [inventory],
  );

  const items = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CATALOG_ITEMS.filter((item) => {
      if (cat !== "all" && item.category !== cat) return false;
      if (q && !`${item.name} ${item.description}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [cat, search]);

  const onBuy = (item: StoreItem) => {
    setBuyItem(item);
    setBuyOpen(true);
  };

  return (
    <div className="space-y-5">
      {/* Filter + search */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="-mx-1 overflow-x-auto pb-1">
          <div className="flex min-w-max gap-2 px-1">
            <FilterPill
              active={cat === "all"}
              onClick={() => setCat("all")}
              icon={<LayoutGrid className="size-4" />}
              label="Tümü"
            />
            {CATEGORY_ORDER.map((c) => {
              const meta = CATEGORY_META[c];
              const Icon = meta.icon;
              return (
                <FilterPill
                  key={c}
                  active={cat === c}
                  onClick={() => setCat(c)}
                  icon={<Icon className={cn("size-4", cat === c && meta.accent)} />}
                  label={meta.label}
                />
              );
            })}
          </div>
        </div>

        <div className="relative w-full lg:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Ürün ara..."
            className="h-10 pl-9"
          />
        </div>
      </div>

      {/* Grid */}
      {items.length === 0 ? (
        <div className="glass-card p-12 text-center text-sm text-muted-foreground">
          Ürün bulunamadı.
        </div>
      ) : (
        <motion.div
          key={cat + search}
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
        >
          {items.map((item) => (
            <StoreItemCard
              key={item.id}
              item={item}
              active={isItemActive(item.id)}
              owned={!item.consumable && ownedIds.has(item.id)}
              quantity={ownedQuantity(item.id)}
              onBuy={onBuy}
            />
          ))}
        </motion.div>
      )}

      <PurchaseDialog item={buyItem} open={buyOpen} onOpenChange={setBuyOpen} />
    </div>
  );
}

function FilterPill({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "relative inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors",
        active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
      )}
    >
      {active && (
        <motion.span
          layoutId="store-cat-pill"
          className="absolute inset-0 rounded-xl bg-primary/15 ring-1 ring-primary/30"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
      <span className="relative">{icon}</span>
      <span className="relative whitespace-nowrap">{label}</span>
    </button>
  );
}
