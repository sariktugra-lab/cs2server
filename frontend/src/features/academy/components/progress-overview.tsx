"use client";

import Link from "next/link";
import { BookOpen, CheckCircle2, Clock, Flame } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMounted } from "@/hooks/use-mounted";
import { useAcademyLibrary, useAcademyStore } from "../academy.store";
import { getType, readingTime } from "../constants";

export function ProgressOverview() {
  const mounted = useMounted();
  const library = useAcademyLibrary();
  const progress = useAcademyStore((s) => s.progress);
  const favorites = useAcademyStore((s) => s.favorites);

  if (!mounted) {
    return <div className="glass-card h-48 animate-pulse" />;
  }

  const withProgress = library
    .filter((c) => (progress[c.id] ?? 0) > 0)
    .sort((a, b) => (progress[b.id] ?? 0) - (progress[a.id] ?? 0));
  const completed = withProgress.filter((c) => progress[c.id] >= 100);
  const inProgress = withProgress.filter((c) => progress[c.id] < 100);

  const stats = [
    { icon: BookOpen, label: "Başlanan", value: withProgress.length, accent: "text-primary" },
    { icon: CheckCircle2, label: "Tamamlanan", value: completed.length, accent: "text-success" },
    { icon: Flame, label: "Favori", value: favorites.length, accent: "text-rose-400" },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-3">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="glass-card flex items-center gap-3 p-4">
              <span className={cn("grid size-10 place-items-center rounded-xl bg-background/50 ring-1 ring-border", s.accent)}>
                <Icon className="size-5" />
              </span>
              <div>
                <p className="text-2xl font-black tabular-nums">{s.value}</p>
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{s.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {inProgress.length > 0 && (
        <div className="glass-card p-5">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <Clock className="size-4 text-primary" /> Devam Edenler
          </h3>
          <ul className="space-y-3">
            {inProgress.map((c) => {
              const type = getType(c.type);
              const Icon = type.icon;
              const pct = progress[c.id];
              return (
                <li key={c.id}>
                  <Link href={`/academy/${c.slug}`} className="group flex items-center gap-3">
                    <span className={cn("grid size-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br text-white", type.gradient)}>
                      <Icon className="size-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium group-hover:text-primary">{c.title}</p>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                          <span className="block h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
                        </span>
                        <span className="font-mono text-[11px] text-muted-foreground">{pct}%</span>
                      </div>
                    </div>
                    <span className="shrink-0 text-[11px] text-muted-foreground">{readingTime(c)} dk</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {completed.length > 0 && (
        <div className="glass-card p-5">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <CheckCircle2 className="size-4 text-success" /> Tamamlananlar
          </h3>
          <ul className="flex flex-wrap gap-2">
            {completed.map((c) => (
              <Link
                key={c.id}
                href={`/academy/${c.slug}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-background/40 px-2.5 py-1.5 text-xs ring-1 ring-border hover:text-primary"
              >
                <CheckCircle2 className="size-3.5 text-success" />
                {c.title}
              </Link>
            ))}
          </ul>
        </div>
      )}

      {withProgress.length === 0 && (
        <div className="glass-card p-12 text-center text-sm text-muted-foreground">
          Henüz içerik başlamadın. Keşfet sekmesinden başla!
        </div>
      )}
    </div>
  );
}
