"use client";

import { toast } from "sonner";
import { ShoppingCart } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEconomyStore } from "../economy.store";
import { RARITY_META } from "../constants";
import type { StoreItem } from "../types";
import { ItemPreview } from "./item-preview";
import { CoinValue, formatCoins } from "./coin-value";

interface PurchaseDialogProps {
  item: StoreItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PurchaseDialog({ item, open, onOpenChange }: PurchaseDialogProps) {
  const balance = useEconomyStore((s) => s.wallet.balance);
  const purchase = useEconomyStore((s) => s.purchase);

  if (!item) return null;

  const price = item.discountPct
    ? Math.round(item.price * (1 - item.discountPct / 100))
    : item.price;
  const after = balance - price;
  const affordable = after >= 0;
  const rarity = RARITY_META[item.rarity];

  const confirm = () => {
    const res = purchase(item);
    if (res.ok) {
      toast.success(res.message, {
        description: item.consumable
          ? "Envanterine eklendi."
          : "Envanterinden kuşanabilirsin.",
      });
      onOpenChange(false);
    } else {
      toast.error(res.message);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-strong">
        <DialogHeader>
          <DialogTitle>Satın Almayı Onayla</DialogTitle>
          <DialogDescription>
            Bu işlem coin bakiyenden düşülecek.
          </DialogDescription>
        </DialogHeader>

        <div className="flex gap-4">
          <ItemPreview item={item} className="size-24 shrink-0" />
          <div className="min-w-0">
            <p className="font-semibold">{item.name}</p>
            <p className={cn("text-xs font-semibold", rarity.text)}>
              {rarity.label}
            </p>
            <p className="mt-1 line-clamp-3 text-xs text-muted-foreground">
              {item.description}
            </p>
          </div>
        </div>

        <div className="space-y-1 rounded-lg bg-background/40 p-3 text-sm ring-1 ring-border">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Fiyat</span>
            <CoinValue value={price} className="font-bold" />
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Mevcut bakiye</span>
            <span className="font-mono">{formatCoins(balance)}</span>
          </div>
          <div className="my-1 border-t border-border" />
          <div className="flex justify-between">
            <span className="font-medium">İşlem sonrası</span>
            <span
              className={cn(
                "font-mono font-bold",
                affordable ? "text-foreground" : "text-destructive",
              )}
            >
              {formatCoins(after)}
            </span>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Vazgeç
          </Button>
          <Button onClick={confirm} disabled={!affordable} className="gap-2">
            <ShoppingCart className="size-4" />
            {affordable ? "Satın Al" : "Yetersiz Bakiye"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
