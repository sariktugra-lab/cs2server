"use client";

import { motion } from "framer-motion";
import { toast } from "sonner";
import { Receipt, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useEconomyStore } from "../economy.store";
import { CATEGORY_META, REFUND_FEE_PCT } from "../constants";
import { CoinValue } from "./coin-value";

const dateFmt = new Intl.DateTimeFormat("tr-TR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export function PurchaseHistory() {
  const purchases = useEconomyStore((s) => s.purchases);
  const refund = useEconomyStore((s) => s.refund);
  const isAdmin = useEconomyStore((s) => s.isAdmin);

  const onRefund = (id: string) => {
    const res = refund(id);
    if (res.ok) toast.success(res.message);
    else toast.error(res.message);
  };

  return (
    <div className="glass-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          <Receipt className="size-4" />
          Satın Alma Geçmişi
        </h3>
        <span className="text-xs text-muted-foreground">
          İade kesintisi %{REFUND_FEE_PCT}
        </span>
      </div>

      {purchases.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted-foreground">
          Henüz satın alma yok.
        </p>
      ) : (
        <ul className="flex flex-col divide-y divide-border/60">
          {purchases.map((p) => {
            const cat = CATEGORY_META[p.category];
            const Icon = cat.icon;
            const refunded = p.status === "refunded";
            return (
              <motion.li
                key={p.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-3 py-3"
              >
                <span
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-lg bg-background/50 ring-1 ring-border",
                    cat.accent,
                  )}
                >
                  <Icon className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{p.itemName}</p>
                  <p className="text-xs text-muted-foreground">
                    {cat.label} · {dateFmt.format(new Date(p.createdAt))}
                  </p>
                </div>

                <CoinValue value={p.price} className="text-sm font-semibold" />

                {refunded ? (
                  <Badge variant="secondary" className="gap-1 text-sky-400">
                    <RotateCcw className="size-3" />
                    İade
                  </Badge>
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onRefund(p.id)}
                    className="gap-1.5"
                  >
                    <RotateCcw className="size-3.5" />
                    {isAdmin ? "İade Et" : "İade"}
                  </Button>
                )}
              </motion.li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
