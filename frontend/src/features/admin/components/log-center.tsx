"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Ban,
  Coins,
  Cog,
  DoorOpen,
  ScrollText,
  Search,
  ShoppingCart,
  Sparkles,
  UserCog,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { ADMIN_LOGS, type LogCat } from "../data";

const catMeta: Record<LogCat, { label: string; icon: typeof Coins; tone: string }> = {
  login: { label: "Giriş", icon: DoorOpen, tone: "text-sky-400" },
  admin: { label: "Yönetici", icon: UserCog, tone: "text-violet-400" },
  coin: { label: "Coin", icon: Coins, tone: "text-amber-400" },
  ban: { label: "Ban", icon: Ban, tone: "text-rose-400" },
  market: { label: "Market", icon: ShoppingCart, tone: "text-emerald-400" },
  ai: { label: "AI", icon: Sparkles, tone: "text-fuchsia-400" },
  system: { label: "Sistem", icon: Cog, tone: "text-cyan-400" },
};

const cats: (LogCat | "all")[] = ["all", "login", "admin", "coin", "ban", "market", "ai", "system"];

const dateFmt = new Intl.DateTimeFormat("tr-TR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", second: "2-digit" });

export function LogCenter() {
  const [cat, setCat] = useState<LogCat | "all">("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ADMIN_LOGS.filter((l) => {
      if (cat !== "all" && l.cat !== cat) return false;
      if (q && !`${l.actor} ${l.action} ${l.detail}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [cat, search]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn(
                "rounded-lg px-2.5 py-1 text-xs font-medium ring-1 transition",
                cat === c ? "bg-primary/15 text-primary ring-primary/30" : "ring-border text-muted-foreground hover:text-foreground",
              )}
            >
              {c === "all" ? "Tümü" : catMeta[c].label}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Log ara..." className="h-9 pl-9" />
        </div>
      </div>

      <div className="glass-card p-4">
        <div className="space-y-1 font-mono text-xs">
          {filtered.map((l) => {
            const meta = catMeta[l.cat];
            const Icon = meta.icon;
            return (
              <motion.div
                key={l.id}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2.5 border-b border-border/40 py-2 last:border-0"
              >
                <span className="shrink-0 text-muted-foreground/70">{dateFmt.format(new Date(l.ts))}</span>
                <span className={cn("inline-flex shrink-0 items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase", meta.tone)}>
                  <Icon className="size-3" /> {meta.label}
                </span>
                <span className="shrink-0 font-bold text-foreground">{l.action}</span>
                <span className="truncate text-muted-foreground">{l.detail}</span>
                <span className="ml-auto shrink-0 text-muted-foreground/70">@{l.actor}</span>
              </motion.div>
            );
          })}
          {filtered.length === 0 && (
            <p className="py-8 text-center text-muted-foreground">Log bulunamadı.</p>
          )}
        </div>
      </div>

      <p className="text-center text-[11px] text-muted-foreground">
        Hiçbir işlem logsuz kalmaz — tüm yönetici, coin, ban, market ve AI işlemleri burada kaydedilir.
      </p>
    </div>
  );
}
