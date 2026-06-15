"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ShieldMinus, ShieldPlus, ToggleLeft, ToggleRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useEconomyStore, CATALOG_ITEMS } from "../economy.store";
import { CATEGORY_META } from "../constants";
import { CoinValue } from "./coin-value";
import { LogViewer } from "./log-viewer";

export function AdminPanel() {
  const grant = useEconomyStore((s) => s.adminGrant);
  const revoke = useEconomyStore((s) => s.adminRevoke);
  const toggleItem = useEconomyStore((s) => s.adminToggleItem);
  const isItemActive = useEconomyStore((s) => s.isItemActive);
  const balance = useEconomyStore((s) => s.wallet.balance);

  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");

  const run = (fn: (a: number, r: string) => { ok: boolean; message: string }) => {
    const res = fn(Number(amount) || 0, reason);
    if (res.ok) {
      toast.success(res.message);
      setAmount("");
      setReason("");
    } else {
      toast.error(res.message);
    }
  };

  return (
    <div className="space-y-5">
      {/* Coin management */}
      <div className="glass-card p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Coin Yönetimi
          </h3>
          <span className="text-xs text-muted-foreground">
            Hedef bakiye: <CoinValue value={balance} className="text-foreground" />
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            type="number"
            min={1}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Miktar"
          />
          <Input
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Sebep (opsiyonel)"
          />
        </div>
        <div className="mt-3 flex gap-3">
          <Button onClick={() => run(grant)} className="flex-1 gap-2">
            <ShieldPlus className="size-4" />
            Coin Yükle
          </Button>
          <Button
            variant="outline"
            onClick={() => run(revoke)}
            className="flex-1 gap-2 text-rose-400"
          >
            <ShieldMinus className="size-4" />
            Coin Kes
          </Button>
        </div>
      </div>

      {/* Item management */}
      <div className="glass-card p-5">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Ürün Yönetimi
        </h3>
        <div className="max-h-72 space-y-1.5 overflow-y-auto pr-1">
          {CATALOG_ITEMS.map((item) => {
            const active = isItemActive(item.id);
            const cat = CATEGORY_META[item.category];
            const Icon = cat.icon;
            return (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-lg bg-background/40 p-2.5 ring-1 ring-border"
              >
                <Icon className={cn("size-4 shrink-0", cat.accent)} />
                <span className="min-w-0 flex-1 truncate text-sm">{item.name}</span>
                <CoinValue value={item.price} className="text-xs text-muted-foreground" />
                <button
                  onClick={() => toggleItem(item.id)}
                  className={cn(
                    "inline-flex items-center gap-1 text-xs font-semibold",
                    active ? "text-success" : "text-muted-foreground",
                  )}
                  aria-label={active ? "Pasifleştir" : "Aktifleştir"}
                >
                  {active ? (
                    <ToggleRight className="size-5" />
                  ) : (
                    <ToggleLeft className="size-5" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <LogViewer />
    </div>
  );
}
