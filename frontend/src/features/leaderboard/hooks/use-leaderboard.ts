"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  getCategory,
  getPeriod,
  PAGE_SIZE,
} from "../constants";
import { CLANS, PLAYERS } from "../data";
import type {
  CategoryId,
  ClanStatRow,
  LeaderboardEntry,
  PlayerStatRow,
  TimePeriod,
  TrendDirection,
} from "../types";

function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return (h >>> 0) / 4294967296;
}

interface RankableRow {
  id: string;
  name: string;
  avatarColor: string;
  region: string;
  metricValue: number;
  isClan: boolean;
  subtitle: string;
  meta?: { tag?: string; members?: number };
}

export function useLeaderboard() {
  const [category, setCategory] = useState<CategoryId>("kills");
  const [period, setPeriod] = useState<TimePeriod>("alltime");
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("all");
  const [page, setPage] = useState(1);
  const [realtime, setRealtime] = useState(true);

  const [players, setPlayers] = useState<PlayerStatRow[]>(() =>
    PLAYERS.map((p) => ({ ...p })),
  );
  const [clans, setClans] = useState<ClanStatRow[]>(() =>
    CLANS.map((c) => ({ ...c })),
  );
  const [updatedIds, setUpdatedIds] = useState<Set<string>>(new Set());

  // Reset to first page whenever a filter changes.
  useEffect(() => {
    setPage(1);
  }, [category, period, region, search]);

  // --- Realtime simulation -------------------------------------------------
  const realtimeRef = useRef(realtime);
  realtimeRef.current = realtime;
  useEffect(() => {
    if (!realtime) return;
    const id = setInterval(() => {
      const touched = new Set<string>();
      setPlayers((prev) => {
        const next = prev.map((p) => ({ ...p }));
        for (let n = 0; n < 5; n++) {
          const idx = Math.floor(Math.random() * next.length);
          const row = next[idx];
          touched.add(row.id);
          row.kills += Math.floor(Math.random() * 6) + 1;
          row.headshots += Math.floor(Math.random() * 4);
          row.xp += Math.floor(Math.random() * 600) + 50;
          row.coins += Math.floor(Math.random() * 400);
          row.rankPoints += Math.floor(Math.random() * 9) - 3;
          if (Math.random() > 0.7) row.mvp += 1;
          if (Math.random() > 0.6) row.playtimeHours += 1;
        }
        return next;
      });
      setClans((prev) => {
        const next = prev.map((c) => ({ ...c }));
        const idx = Math.floor(Math.random() * next.length);
        touched.add(next[idx].id);
        next[idx].score += Math.floor(Math.random() * 800) + 100;
        if (Math.random() > 0.6) next[idx].wins += 1;
        return next;
      });
      setUpdatedIds(touched);
    }, 3500);
    return () => clearInterval(id);
  }, [realtime]);

  const def = getCategory(category);
  const factor = getPeriod(period).factor;

  // --- Build ranked list ----------------------------------------------------
  const ranked = useMemo<LeaderboardEntry[]>(() => {
    const source: RankableRow[] = def.isClan
      ? clans.map((c) => ({
          id: c.id,
          name: c.name,
          avatarColor: c.avatarColor,
          region: c.region,
          metricValue: c.score,
          isClan: true,
          subtitle: `[${c.tag}] · ${c.members} üye`,
          meta: { tag: c.tag, members: c.members },
        }))
      : players.map((p) => ({
          id: p.id,
          name: p.name,
          avatarColor: p.avatarColor,
          region: p.region,
          metricValue: Number(
            (p as unknown as Record<string, number>)[def.metric] ?? 0,
          ),
          isClan: false,
          subtitle: p.clanTag ? `${p.tier} · [${p.clanTag}]` : p.tier,
        }));

    // Regional vs global ranking.
    const filteredByRegion =
      region === "all" ? source : source.filter((r) => r.region === region);

    const scored = filteredByRegion.map((r) => ({
      ...r,
      value: Math.round(r.metricValue * factor),
    }));

    const current = [...scored].sort((a, b) => b.value - a.value);
    const rankById = new Map(current.map((r, i) => [r.id, i + 1]));

    // Deterministic "previous" ordering for trend arrows.
    const previous = [...scored]
      .map((r) => ({
        id: r.id,
        v: r.value * (1 + (hashStr(r.id + period) - 0.5) * 0.08),
      }))
      .sort((a, b) => b.v - a.v);
    const prevRankById = new Map(previous.map((r, i) => [r.id, i + 1]));

    return current.map((r, i) => {
      const rank = i + 1;
      const prevRank = prevRankById.get(r.id) ?? rank;
      const delta = prevRank - rank;
      const trend: TrendDirection =
        delta > 0 ? "up" : delta < 0 ? "down" : "same";
      return {
        id: r.id,
        rank,
        trend,
        trendDelta: Math.abs(delta),
        name: r.name,
        subtitle: r.subtitle,
        avatarColor: r.avatarColor,
        region: r.region,
        value: r.value,
        isClan: r.isClan,
        meta: r.meta,
      };
    });
  }, [players, clans, def, factor, region, period]);

  // --- Search + pagination --------------------------------------------------
  const searched = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return ranked;
    return ranked.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.meta?.tag?.toLowerCase().includes(q),
    );
  }, [ranked, search]);

  const totalEntries = searched.length;
  const totalPages = Math.max(1, Math.ceil(totalEntries / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageEntries = searched.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const topThree = ranked.slice(0, 3);
  const leaders = ranked.slice(0, 8);

  return {
    // filters
    category,
    setCategory,
    period,
    setPeriod,
    search,
    setSearch,
    region,
    setRegion,
    realtime,
    setRealtime,
    // pagination
    page: safePage,
    setPage,
    totalPages,
    totalEntries,
    pageSize: PAGE_SIZE,
    // data
    def,
    entries: pageEntries,
    topThree,
    leaders,
    players,
    updatedIds,
  };
}

export type UseLeaderboard = ReturnType<typeof useLeaderboard>;
