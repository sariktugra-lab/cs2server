"use client";

import { useEffect, useState } from "react";

export interface LiveStats {
  players: number;
  servers: number;
  serversOnline: boolean;
}

/**
 * Lightweight simulated live platform stats for the navbar (online players +
 * server status). Swap the interval for a `getSocket()` subscription when the
 * realtime backend is available. Starts after mount to stay hydration-safe.
 */
export function useLiveStats(): LiveStats & { mounted: boolean } {
  const [mounted, setMounted] = useState(false);
  const [players, setPlayers] = useState(1284);
  const [servers] = useState(18);

  useEffect(() => {
    setMounted(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = setInterval(() => {
      setPlayers((p) => Math.max(900, p + Math.round((Math.random() - 0.45) * 16)));
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return { players, servers, serversOnline: true, mounted };
}
