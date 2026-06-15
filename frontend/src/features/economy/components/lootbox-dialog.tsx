"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { KeyRound, Package, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEconomyStore } from "../economy.store";
import { LOOT_POOLS, getItem } from "../data";
import { RARITY_META } from "../constants";
import type { StoreItem } from "../types";
import { ItemPreview } from "./item-preview";

const TILE = 104; // px (w-24 + gap)
type Phase = "idle" | "spinning" | "revealed";

interface LootboxDialogProps {
  caseItem: StoreItem | null;
  caseInstanceId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LootboxDialog({
  caseItem,
  caseInstanceId,
  open,
  onOpenChange,
}: LootboxDialogProps) {
  const openCase = useEconomyStore((s) => s.openCase);
  const ownedQuantity = useEconomyStore((s) => s.ownedQuantity);

  const viewportRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [reel, setReel] = useState<StoreItem[]>([]);
  const [targetX, setTargetX] = useState(0);
  const [won, setWon] = useState<StoreItem | null>(null);

  const keyCount = (() => {
    const key = getItem("key-standard");
    return key ? ownedQuantity("key-standard") : 0;
  })();

  const reset = () => {
    setPhase("idle");
    setReel([]);
    setWon(null);
    setTargetX(0);
  };

  const handleOpenChange = (o: boolean) => {
    if (!o) reset();
    onOpenChange(o);
  };

  const spin = () => {
    if (!caseItem || !caseInstanceId || !caseItem.lootPoolId) return;
    const res = openCase(caseInstanceId);
    if (!res.ok || !res.wonItemId) {
      toast.error(res.message);
      return;
    }
    const wonItem = getItem(res.wonItemId)!;
    const pool = (LOOT_POOLS[caseItem.lootPoolId] ?? [])
      .map((id) => getItem(id))
      .filter((i): i is StoreItem => !!i);

    const length = 52;
    const wonIndex = length - 6;
    const built: StoreItem[] = Array.from(
      { length },
      () => pool[Math.floor(Math.random() * pool.length)],
    );
    built[wonIndex] = wonItem;

    const vw = viewportRef.current?.clientWidth ?? 480;
    const target = -(wonIndex * TILE + TILE / 2 - vw / 2);

    setWon(wonItem);
    setReel(built);
    setTargetX(target);
    setPhase("spinning");
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="glass-strong max-w-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Package className="size-5 text-orange-400" />
            {caseItem?.name ?? "Kasa"}
          </DialogTitle>
          <DialogDescription>
            {caseItem?.requiresKey
              ? "Açmak için 1 anahtar kullanılır."
              : "Kasayı aç ve ödülünü gör."}
          </DialogDescription>
        </DialogHeader>

        {/* Reel viewport */}
        <div
          ref={viewportRef}
          className="relative h-32 overflow-hidden rounded-xl bg-background/50 ring-1 ring-border"
        >
          {/* center marker */}
          <div className="absolute left-1/2 top-0 z-20 h-full w-0.5 -translate-x-1/2 bg-primary shadow-glow" />
          <div className="absolute left-1/2 top-0 z-20 -translate-x-1/2 border-x-8 border-t-8 border-x-transparent border-t-primary" />

          {phase === "idle" ? (
            <div className="grid h-full place-items-center">
              {caseItem && (
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                >
                  <ItemPreview item={caseItem} className="size-24" />
                </motion.div>
              )}
            </div>
          ) : (
            <motion.div
              className="absolute top-1/2 flex -translate-y-1/2 gap-2 px-1"
              initial={{ x: 0 }}
              animate={{ x: targetX }}
              transition={{ duration: 5, ease: [0.12, 0.8, 0.18, 1] }}
              onAnimationComplete={() => setPhase("revealed")}
            >
              {reel.map((tile, i) => (
                <div key={i} className="w-24 shrink-0">
                  <ItemPreview item={tile} className="h-24 w-24" />
                </div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Result / actions */}
        {phase === "revealed" && won ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-4 rounded-xl bg-background/50 p-4 ring-1 ring-border"
          >
            <ItemPreview item={won} className="size-16 shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Sparkles className="size-3.5 text-amber-400" />
                Kazandın!
              </p>
              <p className="truncate font-bold">{won.name}</p>
              <p className={cn("text-xs font-semibold", RARITY_META[won.rarity].text)}>
                {RARITY_META[won.rarity].label}
              </p>
            </div>
            <Button variant="outline" onClick={() => handleOpenChange(false)}>
              Kapat
            </Button>
          </motion.div>
        ) : (
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <KeyRound className="size-4 text-yellow-400" />
              Anahtar: <span className="font-mono font-semibold">{keyCount}</span>
            </span>
            <Button
              onClick={spin}
              disabled={phase === "spinning" || (caseItem?.requiresKey && keyCount < 1)}
              className="gap-2"
            >
              <Package className="size-4" />
              {phase === "spinning" ? "Açılıyor..." : "Kasayı Aç"}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
