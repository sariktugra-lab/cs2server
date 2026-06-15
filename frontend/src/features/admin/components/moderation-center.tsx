"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import {
  Ban,
  Eye,
  Megaphone,
  MessageSquare,
  ScrollText,
  ShieldAlert,
  Trash2,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { MOD_QUEUE, type ModItem, type ModType } from "../data";

const typeLabel: Record<ModType, string> = {
  chat: "Sohbet",
  forum: "Forum",
  profile: "Profil",
  report: "Rapor",
  spam: "Spam",
  ad: "Reklam",
};

const riskTone = (r: number) =>
  r >= 80 ? "text-destructive" : r >= 50 ? "text-warning" : "text-success";
const riskBg = (r: number) =>
  r >= 80 ? "bg-destructive" : r >= 50 ? "bg-warning" : "bg-success";

const timeFmt = new Intl.DateTimeFormat("tr-TR", { hour: "2-digit", minute: "2-digit" });

export function ModerationCenter() {
  const [queue, setQueue] = useState<ModItem[]>(
    [...MOD_QUEUE].sort((a, b) => b.aiRisk - a.aiRisk),
  );
  const [filter, setFilter] = useState<ModType | "all">("all");
  const [inspect, setInspect] = useState<ModItem | null>(null);

  const resolve = (id: string, msg: string) => {
    setQueue((q) => q.filter((x) => x.id !== id));
    toast.success(msg);
  };

  const list = queue.filter((x) => filter === "all" || x.type === filter);
  const types: (ModType | "all")[] = ["all", "chat", "forum", "profile", "report", "spam", "ad"];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="glass-card flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-70" />
            <span className="relative inline-flex size-2.5 rounded-full bg-success" />
          </span>
          <span className="text-sm font-semibold">Canlı Moderasyon</span>
          <Badge variant="secondary">{queue.length} bekliyor</Badge>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={cn(
                "rounded-lg px-2.5 py-1 text-xs font-medium ring-1 transition",
                filter === t ? "bg-primary/15 text-primary ring-primary/30" : "ring-border text-muted-foreground hover:text-foreground",
              )}
            >
              {t === "all" ? "Tümü" : typeLabel[t]}
            </button>
          ))}
        </div>
      </div>

      {/* Queue */}
      {list.length === 0 ? (
        <div className="glass-card p-12 text-center text-sm text-muted-foreground">
          Kuyruk temiz — bekleyen içerik yok. 🎉
        </div>
      ) : (
        <ul className="space-y-3">
          <AnimatePresence initial={false}>
            {list.map((item) => (
              <motion.li
                key={item.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center"
              >
                {/* Risk ring */}
                <div className="flex shrink-0 items-center gap-3">
                  <div className="relative grid size-12 place-items-center">
                    <svg className="size-12 -rotate-90" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" strokeWidth="3" className="text-muted/40" />
                      <circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"
                        strokeDasharray={`${(item.aiRisk / 100) * 94} 94`} className={riskTone(item.aiRisk)} />
                    </svg>
                    <span className={cn("absolute font-mono text-xs font-black", riskTone(item.aiRisk))}>{item.aiRisk}</span>
                  </div>
                  <div className="sm:hidden">
                    <Badge variant="secondary">{typeLabel[item.type]}</Badge>
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="hidden sm:inline"><Badge variant="secondary">{typeLabel[item.type]}</Badge></span>
                    <span className="text-sm font-semibold">@{item.author}</span>
                    <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider", item.aiRisk >= 80 ? "bg-destructive/15 text-destructive" : "bg-warning/15 text-warning")}>
                      {item.reason}
                    </span>
                    <span className="ml-auto text-[10px] text-muted-foreground">{timeFmt.format(new Date(item.ts))}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">“{item.content}”</p>
                  <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-muted">
                    <div className={cn("h-full rounded-full", riskBg(item.aiRisk))} style={{ width: `${item.aiRisk}%` }} />
                  </div>
                </div>

                {/* One-click actions */}
                <div className="flex shrink-0 flex-wrap gap-1.5">
                  <Action icon={Trash2} label="Sil" tone="text-rose-400" onClick={() => resolve(item.id, "İçerik silindi")} />
                  <Action icon={Ban} label="Ban" tone="text-destructive" onClick={() => resolve(item.id, `@${item.author} banlandı`)} />
                  <Action icon={Megaphone} label="Uyar" tone="text-amber-400" onClick={() => resolve(item.id, `@${item.author} uyarıldı`)} />
                  <Action icon={Eye} label="İncele" onClick={() => setInspect(item)} />
                  <Action icon={ScrollText} label="Log" onClick={() => toast.info("İşlem logu açılıyor (demo)")} />
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}

      <InspectDialog item={inspect} onClose={() => setInspect(null)} />
    </div>
  );
}

function Action({
  icon: Icon,
  label,
  tone,
  onClick,
}: {
  icon: typeof Ban;
  label: string;
  tone?: string;
  onClick: () => void;
}) {
  return (
    <Button variant="outline" size="sm" onClick={onClick} className={cn("gap-1.5", tone)}>
      <Icon className="size-3.5" />
      <span className="hidden sm:inline">{label}</span>
    </Button>
  );
}

function InspectDialog({ item, onClose }: { item: ModItem | null; onClose: () => void }) {
  if (!item) return null;
  return (
    <Dialog open={!!item} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="glass-strong">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ShieldAlert className="size-5 text-primary" /> İçerik İncelemesi
          </DialogTitle>
          <DialogDescription>AI risk puanı ve içerik detayı</DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <div className="flex items-center gap-3 rounded-lg bg-background/40 p-3 ring-1 ring-border">
            <span className={cn("font-mono text-2xl font-black", riskTone(item.aiRisk))}>{item.aiRisk}</span>
            <div>
              <p className="text-sm font-semibold">{item.reason}</p>
              <p className="text-[11px] text-muted-foreground">AI risk puanı · {typeLabel[item.type]}</p>
            </div>
          </div>
          <div className="rounded-lg bg-background/40 p-3 ring-1 ring-border">
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><MessageSquare className="size-3.5" /> @{item.author}</p>
            <p className="mt-1 text-sm">“{item.content}”</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
