"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

function useTypewriter(paragraphs: string[], cps = 55) {
  const full = paragraphs.join("\n");
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setCount(full.length);
      return;
    }
    setCount(0);
    const id = setInterval(() => {
      setCount((c) => {
        if (c >= full.length) {
          clearInterval(id);
          return c;
        }
        return c + 1;
      });
    }, 1000 / cps);
    return () => clearInterval(id);
  }, [full, cps]);

  const shown = full.slice(0, count);
  return { lines: shown.split("\n"), done: count >= full.length };
}

export function AiAnalysis({ description }: { description: string[] }) {
  const { lines, done } = useTypewriter(description);

  return (
    <div className="glass-card relative overflow-hidden p-5 sm:p-6">
      <div className="pointer-events-none absolute -left-16 -top-16 size-48 rounded-full bg-primary/15 blur-[80px]" />
      <div className="relative">
        <div className="mb-3 flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg bg-primary/15 ring-1 ring-primary/25">
            <Sparkles className="size-4 text-primary" />
          </span>
          <div>
            <h3 className="text-sm font-bold">AI Oyun Stili Analizi</h3>
            <p className="text-[11px] text-muted-foreground">
              İstatistiklerinden üretildi
            </p>
          </div>
        </div>

        <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
          {lines.map((line, i) => (
            <p key={i}>
              {line}
              {!done && i === lines.length - 1 && (
                <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-primary" />
              )}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
