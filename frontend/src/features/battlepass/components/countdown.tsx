"use client";

import { useEffect, useState } from "react";
import { useMounted } from "@/hooks/use-mounted";
import { SEASON_END } from "../constants";

function parts(ms: number) {
  const clamp = Math.max(0, ms);
  return {
    d: Math.floor(clamp / 86_400_000),
    h: Math.floor((clamp / 3_600_000) % 24),
    m: Math.floor((clamp / 60_000) % 60),
    s: Math.floor((clamp / 1000) % 60),
  };
}

export function Countdown() {
  const mounted = useMounted();
  const [now, setNow] = useState(SEASON_END);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const p = parts(SEASON_END - (mounted ? now : SEASON_END));
  const cells: { v: number; label: string }[] = [
    { v: p.d, label: "Gün" },
    { v: p.h, label: "Saat" },
    { v: p.m, label: "Dk" },
    { v: p.s, label: "Sn" },
  ];

  return (
    <div className="flex items-center gap-1.5">
      {cells.map((c, i) => (
        <div key={c.label} className="flex items-center gap-1.5">
          <div className="flex flex-col items-center">
            <span className="min-w-9 rounded-lg bg-background/60 px-2 py-1 text-center font-mono text-lg font-black tabular-nums ring-1 ring-border">
              {String(c.v).padStart(2, "0")}
            </span>
            <span className="mt-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">
              {c.label}
            </span>
          </div>
          {i < cells.length - 1 && (
            <span className="-mt-4 font-black text-muted-foreground/50">:</span>
          )}
        </div>
      ))}
    </div>
  );
}
