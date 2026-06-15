"use client";

import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Check, Coins, Crown } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useEconomyStore } from "@/features/economy";
import { useBattlePassStore } from "../battlepass.store";
import { PREMIUM_PRICE } from "../constants";

const PERKS = [
  "100 seviyenin tüm premium ödülleri",
  "Anında +10 seviye atlama",
  "%20 ekstra XP kazancı",
  "Özel premium çerçeve ve rozetler",
  "Sezon sonu efsanevi skin",
];

export function PremiumDialog({ trigger }: { trigger?: ReactNode }) {
  const balance = useEconomyStore((s) => s.wallet.balance);
  const premium = useBattlePassStore((s) => s.premium);
  const buyPremium = useBattlePassStore((s) => s.buyPremium);
  const [open, setOpen] = useState(false);

  const affordable = balance >= PREMIUM_PRICE;

  const confirm = () => {
    const res = buyPremium();
    if (res.ok) {
      toast.success(res.message, { description: "İyi oyunlar!" });
      setOpen(false);
    } else {
      toast.error(res.message);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button className="gap-2" disabled={premium}>
            <Crown className="size-4" />
            {premium ? "Premium Aktif" : "Premium Al"}
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="glass-strong">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Crown className="size-5 text-amber-400" />
            Premium Battle Pass
          </DialogTitle>
          <DialogDescription>
            Sezonun tüm premium ödüllerinin kilidini aç.
          </DialogDescription>
        </DialogHeader>

        <ul className="space-y-2">
          {PERKS.map((perk) => (
            <li key={perk} className="flex items-start gap-2 text-sm">
              <Check className="mt-0.5 size-4 shrink-0 text-success" />
              {perk}
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between rounded-lg bg-background/40 p-3 ring-1 ring-border">
          <span className="text-sm text-muted-foreground">Fiyat</span>
          <span className="inline-flex items-center gap-1.5 font-mono text-lg font-black">
            <Coins className="size-5 text-amber-400" />
            {PREMIUM_PRICE.toLocaleString("tr-TR")}
          </span>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Vazgeç
          </Button>
          <Button onClick={confirm} disabled={premium || !affordable} className="gap-2">
            <Crown className="size-4" />
            {premium
              ? "Zaten Aktif"
              : affordable
                ? "Satın Al"
                : "Yetersiz Bakiye"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
