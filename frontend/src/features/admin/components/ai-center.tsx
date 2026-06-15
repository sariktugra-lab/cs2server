"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  Bot,
  Cpu,
  FileCode,
  Gauge,
  Pencil,
  Play,
  Power,
  Sparkles,
} from "lucide-react";
import { LineChart } from "@/features/profile/components/charts/line-chart";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { AI_CENTER } from "../data";

const dateFmt = new Intl.DateTimeFormat("tr-TR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });

export function AiCenter() {
  const [models, setModels] = useState(AI_CENTER.models);

  const toggle = (id: string) =>
    setModels((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        const status = m.status === "active" ? "paused" : "active";
        toast.success(`${m.name} ${status === "active" ? "aktif edildi" : "duraklatıldı"}`);
        return { ...m, status };
      }),
    );

  return (
    <div className="space-y-6">
      {/* Usage stats */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat icon={Gauge} label="Bugün İstek" value={AI_CENTER.usage.today.toLocaleString("tr-TR")} accent="text-fuchsia-400" />
        <Stat icon={Cpu} label="Aylık İstek" value={`${(AI_CENTER.usage.month / 1000).toFixed(0)}K`} accent="text-violet-400" />
        <Stat icon={Sparkles} label="Token" value={AI_CENTER.usage.tokens} accent="text-primary" />
        <Stat icon={Bot} label="Aylık Maliyet" value={`$${AI_CENTER.usage.cost}`} accent="text-amber-400" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Models */}
        <div className="glass-card p-5 lg:col-span-2">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">AI Modelleri</h3>
          <ul className="space-y-2.5">
            {models.map((m) => {
              const active = m.status === "active";
              return (
                <li key={m.id} className="flex items-center gap-3 rounded-xl bg-background/40 p-3 ring-1 ring-border">
                  <span className={cn("grid size-10 shrink-0 place-items-center rounded-lg ring-1", active ? "bg-fuchsia-500/15 text-fuchsia-400 ring-fuchsia-500/25" : "bg-muted text-muted-foreground ring-border")}>
                    <Bot className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2 text-sm font-semibold">
                      {m.name}
                      {active && m.accuracy > 0 && <span className="font-mono text-[11px] text-success">%{m.accuracy} doğruluk</span>}
                    </p>
                    <p className="text-[11px] text-muted-foreground">{m.task}</p>
                  </div>
                  <Badge variant="secondary" className={cn(active ? "text-success" : "text-muted-foreground")}>
                    {active ? "Aktif" : "Duraklatıldı"}
                  </Badge>
                  <Button variant="ghost" size="icon-sm" onClick={() => toggle(m.id)} aria-label="Aç/Kapat">
                    {active ? <Power className="size-4 text-success" /> : <Play className="size-4" />}
                  </Button>
                </li>
              );
            })}
          </ul>

          {/* Manual analysis + settings */}
          <div className="mt-4 flex flex-wrap gap-2">
            <Button onClick={() => toast.success("Manuel analiz kuyruğa eklendi")} className="gap-1.5">
              <Sparkles className="size-4" /> Manuel Analiz Oluştur
            </Button>
            <Button variant="outline" onClick={() => toast.info("Model ayarları (demo)")} className="gap-1.5">
              <Cpu className="size-4" /> Model Ayarları
            </Button>
          </div>
        </div>

        {/* Usage trend */}
        <div className="glass-card p-5">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Kullanım (24s)</h3>
          <div className="text-fuchsia-400">
            <LineChart data={AI_CENTER.usageTrend} height={90} />
          </div>
          <div className="mt-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Prompt Yönetimi</p>
            <ul className="space-y-1.5">
              {AI_CENTER.prompts.map((p) => (
                <li key={p.id} className="flex items-center gap-2 rounded-lg bg-background/40 p-2 text-xs ring-1 ring-border">
                  <FileCode className="size-3.5 shrink-0 text-primary" />
                  <span className="min-w-0 flex-1 truncate">{p.name}</span>
                  <Button variant="ghost" size="icon-xs" onClick={() => toast.info("Prompt düzenleyici (demo)")} aria-label="Düzenle">
                    <Pencil className="size-3" />
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Analysis history */}
      <div className="glass-card p-5">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">AI Analiz Geçmişi</h3>
        <ul className="divide-y divide-border/60">
          {AI_CENTER.history.map((h) => (
            <li key={h.id} className="flex items-center gap-3 py-2.5">
              <Badge variant="secondary" className="font-mono text-[10px]">{h.type}</Badge>
              <span className="min-w-0 flex-1 truncate text-sm">{h.target}</span>
              {h.flagged && <span className="rounded-full bg-destructive/15 px-2 py-0.5 text-[10px] font-bold text-destructive">FLAG</span>}
              <span className="font-mono text-xs font-bold text-primary">%{h.confidence}</span>
              <span className="hidden text-[11px] text-muted-foreground sm:block">{dateFmt.format(new Date(h.ts))}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value, accent }: { icon: typeof Bot; label: string; value: string; accent: string }) {
  return (
    <div className="glass-card flex items-center gap-3 p-4">
      <span className={cn("grid size-10 place-items-center rounded-xl bg-background/50 ring-1 ring-border", accent)}>
        <Icon className="size-5" />
      </span>
      <div>
        <p className="text-xl font-black tabular-nums">{value}</p>
        <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}
