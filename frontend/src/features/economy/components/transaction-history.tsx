"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { History, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { LineChart } from "@/features/profile/components/charts/line-chart";
import { useEconomyStore } from "../economy.store";
import { TX_META } from "../constants";
import { CoinValue } from "./coin-value";

type FilterKey = "all" | "in" | "out";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "Tümü" },
  { key: "in", label: "Gelen" },
  { key: "out", label: "Giden" },
];

const dateFmt = new Intl.DateTimeFormat("tr-TR", {
  day: "2-digit",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
});

export function TransactionHistory() {
  const transactions = useEconomyStore((s) => s.transactions);
  const [filter, setFilter] = useState<FilterKey>("all");

  // Coin history series (chronological balance).
  const series = useMemo(() => {
    const chrono = [...transactions].reverse().map((t) => t.balanceAfter);
    return chrono.length > 1 ? chrono : [...chrono, ...chrono];
  }, [transactions]);

  const filtered = useMemo(
    () =>
      transactions.filter((t) =>
        filter === "all"
          ? true
          : filter === "in"
            ? t.amount > 0
            : t.amount < 0,
      ),
    [transactions, filter],
  );

  return (
    <div className="space-y-4">
      {/* Coin history chart */}
      <div className="glass-card p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <TrendingUp className="size-4 text-primary" />
            Coin Geçmişi
          </h3>
          <CoinValue
            value={transactions[0]?.balanceAfter ?? 0}
            className="text-sm font-bold"
          />
        </div>
        <div className="text-primary">
          <LineChart data={series} height={70} />
        </div>
      </div>

      {/* Transaction list */}
      <div className="glass-card p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <History className="size-4" />
            İşlem Geçmişi
          </h3>
          <div className="inline-flex rounded-lg bg-muted/60 p-0.5">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={cn(
                  "rounded-md px-3 py-1 text-xs font-medium transition-colors",
                  filter === f.key
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <ul className="flex flex-col divide-y divide-border/60">
          {filtered.length === 0 && (
            <li className="py-8 text-center text-sm text-muted-foreground">
              İşlem bulunamadı.
            </li>
          )}
          {filtered.slice(0, 40).map((t) => {
            const meta = TX_META[t.type];
            const Icon = meta.icon;
            const positive = t.amount > 0;
            return (
              <motion.li
                key={t.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3 py-3"
              >
                <span
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-lg bg-background/50 ring-1 ring-border",
                    meta.tone,
                  )}
                >
                  <Icon className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{t.description}</p>
                  <p className="text-xs text-muted-foreground">
                    {meta.label}
                    {t.counterparty && ` · ${t.counterparty}`} ·{" "}
                    {dateFmt.format(new Date(t.createdAt))}
                  </p>
                </div>
                <div className="text-right">
                  <CoinValue
                    value={t.amount}
                    showSign
                    className={cn(
                      "text-sm font-bold",
                      positive ? "text-success" : "text-rose-400",
                    )}
                    iconClassName="hidden"
                  />
                  <p className="font-mono text-[11px] text-muted-foreground">
                    {t.balanceAfter.toLocaleString("tr-TR")}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
