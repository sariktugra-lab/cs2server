"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Check, Package, PackageOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { staggerContainer, staggerItem } from "@/features/home/motion";
import { useEconomyStore } from "../economy.store";
import { getItem } from "../data";
import { CATEGORY_META, RARITY_META } from "../constants";
import type { OwnedItem, StoreItem } from "../types";
import { ItemPreview } from "./item-preview";
import { LootboxDialog } from "./lootbox-dialog";

export function InventoryPanel() {
  const inventory = useEconomyStore((s) => s.inventory);
  const equip = useEconomyStore((s) => s.equip);

  const [caseItem, setCaseItem] = useState<StoreItem | null>(null);
  const [caseInstanceId, setCaseInstanceId] = useState<string | null>(null);
  const [lootOpen, setLootOpen] = useState(false);

  const openLoot = (item: StoreItem, instanceId: string) => {
    setCaseItem(item);
    setCaseInstanceId(instanceId);
    setLootOpen(true);
  };

  const onEquip = (o: OwnedItem) => {
    equip(o.instanceId);
    toast.success(o.equipped ? "Kuşanım kaldırıldı" : "Kuşanıldı");
  };

  if (inventory.length === 0) {
    return (
      <div className="glass-card flex flex-col items-center gap-2 p-12 text-center">
        <Package className="size-8 text-muted-foreground" />
        <p className="font-semibold">Envanterin boş</p>
        <p className="text-sm text-muted-foreground">
          Mağazadan ürün satın alarak koleksiyonunu büyüt.
        </p>
      </div>
    );
  }

  return (
    <>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
      >
        {inventory.map((o) => {
          const item = getItem(o.itemId);
          if (!item) return null;
          const cat = CATEGORY_META[item.category];
          const rarity = RARITY_META[item.rarity];
          const Icon = cat.icon;
          const isCase = item.category === "loot_box";
          const isKey = item.category === "case_key";

          return (
            <motion.div
              key={o.instanceId}
              variants={staggerItem}
              className={cn(
                "glass-card glass-hover relative flex flex-col gap-3 p-3.5",
                o.equipped && "ring-1 ring-primary/50",
              )}
            >
              {o.equipped && (
                <span className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground">
                  <Check className="size-3" /> Aktif
                </span>
              )}
              {(o.quantity ?? 0) > 1 && (
                <Badge className="absolute left-3 top-3 z-10 bg-background/80 font-mono">
                  {o.quantity}x
                </Badge>
              )}

              <ItemPreview item={item} className="aspect-square w-full" />

              <div className="flex items-center gap-1.5">
                <Icon className={cn("size-3.5", cat.accent)} />
                <span className={cn("text-[11px] font-semibold", rarity.text)}>
                  {rarity.label}
                </span>
              </div>
              <h3 className="-mt-1 truncate text-sm font-semibold">{item.name}</h3>

              <div className="mt-auto">
                {isCase ? (
                  <Button
                    size="sm"
                    className="w-full gap-1.5"
                    onClick={() => openLoot(item, o.instanceId)}
                  >
                    <PackageOpen className="size-4" />
                    Aç
                  </Button>
                ) : isKey ? (
                  <Button size="sm" variant="outline" className="w-full" disabled>
                    Anahtar
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant={o.equipped ? "outline" : "default"}
                    className="w-full"
                    onClick={() => onEquip(o)}
                  >
                    {o.equipped ? "Çıkar" : "Kuşan"}
                  </Button>
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      <LootboxDialog
        caseItem={caseItem}
        caseInstanceId={caseInstanceId}
        open={lootOpen}
        onOpenChange={setLootOpen}
      />
    </>
  );
}
