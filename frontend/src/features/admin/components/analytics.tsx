"use client";

import { type ReactNode } from "react";
import { LineChart } from "@/features/profile/components/charts/line-chart";
import { BarChart } from "@/features/profile/components/charts/bar-chart";
import { RadialProgress } from "@/features/profile/components/charts/radial-progress";
import { DonutChart } from "@/features/profile/components/charts/donut-chart";
import { cn } from "@/lib/utils";
import { ANALYTICS } from "../data";

const last = (a: number[]) => a[a.length - 1] ?? 0;
const tl = (n: number) => n.toLocaleString("tr-TR");
const compact = (n: number) =>
  n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(0)}K` : `${n}`;

export function Analytics() {
  const a = ANALYTICS;
  const wauBars = a.wau.map((v, i) => ({ label: `H${i + 1}`, value: v, highlight: i === a.wau.length - 1 }));
  const tourneyBars = a.tournamentParticipation.map((v, i) => ({ label: `H${i + 1}`, value: v }));

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Summary label="Toplam Gelir (30g)" value={`₺${compact(a.revenue.reduce((s, v) => s + v, 0))}`} accent="text-success" />
        <Summary label="MAU" value={compact(last(a.playerGrowth))} accent="text-primary" />
        <Summary label="Coin Dolaşımı" value={compact(last(a.coinCirculation))} accent="text-amber-400" />
        <Summary label="Battle Pass (premium)" value={compact(a.battlePass.premium)} accent="text-violet-400" />
      </div>

      {/* Trend charts */}
      <div className="grid gap-4 lg:grid-cols-2">
        <ChartCard title="Oyuncu Büyümesi" value={compact(last(a.playerGrowth))} tone="text-primary">
          <LineChart data={a.playerGrowth} height={120} />
        </ChartCard>
        <ChartCard title="Gelir Analizi" value={`₺${tl(last(a.revenue))}`} tone="text-success">
          <LineChart data={a.revenue} height={120} />
        </ChartCard>
        <ChartCard title="Coin Dolaşımı" value={compact(last(a.coinCirculation))} tone="text-amber-400">
          <LineChart data={a.coinCirculation} height={120} />
        </ChartCard>
        <ChartCard title="Günlük Aktif Kullanıcı (DAU)" value={compact(last(a.dau))} tone="text-sky-400">
          <LineChart data={a.dau} height={120} />
        </ChartCard>
      </div>

      {/* Bars + breakdowns */}
      <div className="grid gap-4 lg:grid-cols-2">
        <ChartCard title="Haftalık Aktif Kullanıcı (WAU)" tone="text-violet-400">
          <BarChart data={wauBars} height={150} formatValue={compact} />
        </ChartCard>
        <ChartCard title="Turnuva Katılımı" tone="text-emerald-400">
          <BarChart data={tourneyBars} height={150} />
        </ChartCard>

        <ChartCard title="Market Satışları" value={`${tl(last(a.marketSales))}/gün`} tone="text-rose-400">
          <LineChart data={a.marketSales} height={120} />
        </ChartCard>

        {/* Revenue by source donut */}
        <div className="glass-card p-5">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Gelir Kaynağı Dağılımı
          </h3>
          <div className="flex items-center gap-5">
            <DonutChart
              segments={a.revenueBySource}
              centerLabel="100%"
              centerSub="Gelir"
            />
            <ul className="flex-1 space-y-1.5">
              {a.revenueBySource.map((s) => (
                <li key={s.label} className="flex items-center gap-2 text-sm">
                  <span className="size-2.5 rounded-full" style={{ background: s.color }} />
                  <span className="flex-1">{s.label}</span>
                  <span className="font-mono text-xs text-muted-foreground">%{s.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Battle pass + retention */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="glass-card p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Battle Pass İstatistikleri
          </h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Mini label="Ücretsiz" value={compact(a.battlePass.free)} />
            <Mini label="Premium" value={compact(a.battlePass.premium)} />
            <Mini label="Ort. Tier" value={`${a.battlePass.avgTier}`} />
            <Mini label="Tamamlama" value={`%${a.battlePass.completion}`} />
          </div>
        </div>

        <div className="glass-card p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Tutundurma Oranı (Retention)
          </h3>
          <div className="flex items-center justify-around">
            {([["D1", a.retention.d1], ["D7", a.retention.d7], ["D30", a.retention.d30]] as const).map(([k, v]) => (
              <div key={k} className="text-primary">
                <RadialProgress value={v} size={86} strokeWidth={8} label={`%${v}`} sublabel={k} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Summary({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div className="glass-card p-4">
      <p className={cn("text-2xl font-black tabular-nums", accent)}>{value}</p>
      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</p>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-background/40 p-3 text-center ring-1 ring-border">
      <p className="font-mono text-lg font-black text-gradient">{value}</p>
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
    </div>
  );
}

function ChartCard({
  title,
  value,
  tone,
  children,
}: {
  title: string;
  value?: string;
  tone: string;
  children: ReactNode;
}) {
  return (
    <div className="glass-card p-5">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{title}</h3>
        {value && <span className={cn("font-mono text-sm font-bold", tone)}>{value}</span>}
      </div>
      <div className={tone}>{children}</div>
    </div>
  );
}
