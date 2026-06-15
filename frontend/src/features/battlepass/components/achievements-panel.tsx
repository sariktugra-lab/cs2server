"use client";

import { useMemo, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Award, ChevronDown, Pin, Search, Star, Trophy } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { staggerContainer } from "@/features/home/motion";
import { useBattlePassStore } from "../battlepass.store";
import { CATEGORY_LABELS, TIER_META, TIER_ORDER } from "../constants";
import type { AchievementCategory, AchievementTier } from "../types";
import { AchievementCard } from "./achievement-card";

type Status = "all" | "unlocked" | "locked" | "claimable";
const STATUSES: { key: Status; label: string }[] = [
  { key: "all", label: "Tümü" },
  { key: "unlocked", label: "Açık" },
  { key: "claimable", label: "Alınabilir" },
  { key: "locked", label: "Kilitli" },
];

const PAGE = 24;

export function AchievementsPanel() {
  const achievements = useBattlePassStore((s) => s.achievements);
  const pinned = useBattlePassStore((s) => s.pinned);
  const claim = useBattlePassStore((s) => s.claimAchievement);
  const togglePin = useBattlePassStore((s) => s.togglePin);

  const [status, setStatus] = useState<Status>("all");
  const [tier, setTier] = useState<AchievementTier | "all">("all");
  const [category, setCategory] = useState<AchievementCategory | "all">("all");
  const [search, setSearch] = useState("");
  const [visible, setVisible] = useState(PAGE);

  const stats = useMemo(() => {
    const unlocked = achievements.filter((a) => a.unlocked);
    const points = unlocked.reduce((s, a) => s + a.points, 0);
    return {
      unlocked: unlocked.length,
      total: achievements.length,
      points,
      pct: Math.round((unlocked.length / achievements.length) * 100),
      claimable: achievements.filter((a) => a.unlocked && !a.claimed).length,
    };
  }, [achievements]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return achievements.filter((a) => {
      if (tier !== "all" && a.tier !== tier) return false;
      if (category !== "all" && a.category !== category) return false;
      if (status === "unlocked" && !a.unlocked) return false;
      if (status === "locked" && a.unlocked) return false;
      if (status === "claimable" && !(a.unlocked && !a.claimed)) return false;
      if (q) {
        const masked = !a.unlocked && (a.hidden || a.secret);
        if (masked) return false;
        if (!a.name.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [achievements, tier, category, status, search]);

  const pinnedAchievements = pinned
    .map((id) => achievements.find((a) => a.id === id))
    .filter((a): a is NonNullable<typeof a> => !!a);

  const onClaim = (id: string) => {
    const res = claim(id);
    if (res.ok) toast.success(res.message);
    else toast.error(res.message);
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatBox icon={<Trophy className="size-5 text-primary" />} value={`${stats.unlocked}/${stats.total}`} label="Açılan" />
        <StatBox icon={<Star className="size-5 text-amber-400" />} value={stats.points.toLocaleString("tr-TR")} label="Başarım Puanı" />
        <StatBox icon={<Award className="size-5 text-emerald-400" />} value={`%${stats.pct}`} label="Tamamlanma" />
        <StatBox icon={<Pin className="size-5 text-rose-400" />} value={String(stats.claimable)} label="Alınabilir" />
      </div>

      {/* Showcase */}
      <div>
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          <Pin className="size-4 text-primary" /> Başarım Vitrini
        </h3>
        {pinnedAchievements.length === 0 ? (
          <div className="glass-card p-6 text-center text-sm text-muted-foreground">
            Vitrinde başarım yok. Açtığın başarımları sabitle (📌).
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {pinnedAchievements.map((a) => (
              <AchievementCard
                key={a.id}
                achievement={a}
                pinned
                onClaim={onClaim}
                onPin={togglePin}
              />
            ))}
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="inline-flex rounded-lg bg-muted/60 p-0.5">
          {STATUSES.map((s) => (
            <button
              key={s.key}
              onClick={() => setStatus(s.key)}
              className={cn(
                "rounded-md px-3 py-1 text-xs font-medium transition-colors",
                status === s.key ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Tier pills */}
          <div className="inline-flex gap-1">
            <TierPill active={tier === "all"} onClick={() => setTier("all")} label="Hepsi" />
            {TIER_ORDER.map((t) => (
              <TierPill
                key={t}
                active={tier === t}
                onClick={() => setTier(t)}
                label={TIER_META[t].label}
                className={tier === t ? TIER_META[t].text : ""}
              />
            ))}
          </div>

          {/* Category */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-1.5">
                {category === "all" ? "Kategori" : CATEGORY_LABELS[category]}
                <ChevronDown className="size-3.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuRadioGroup
                value={category}
                onValueChange={(v) => setCategory(v as AchievementCategory | "all")}
              >
                <DropdownMenuRadioItem value="all">Tümü</DropdownMenuRadioItem>
                {(Object.keys(CATEGORY_LABELS) as AchievementCategory[]).map((c) => (
                  <DropdownMenuRadioItem key={c} value={c}>
                    {CATEGORY_LABELS[c]}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Search */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Ara..."
              className="h-8 w-36 pl-8"
            />
          </div>
        </div>
      </div>

      {/* Grid */}
      <motion.div
        key={`${status}-${tier}-${category}`}
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.slice(0, visible).map((a) => (
          <AchievementCard
            key={a.id}
            achievement={a}
            pinned={pinned.includes(a.id)}
            onClaim={onClaim}
            onPin={togglePin}
          />
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <p className="py-8 text-center text-sm text-muted-foreground">
          Bu filtrelerle başarım bulunamadı.
        </p>
      )}

      {visible < filtered.length && (
        <div className="flex justify-center">
          <Button variant="outline" onClick={() => setVisible((v) => v + PAGE)}>
            Daha Fazla ({filtered.length - visible})
          </Button>
        </div>
      )}
    </div>
  );
}

function StatBox({
  icon,
  value,
  label,
}: {
  icon: ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div className="glass-card flex items-center gap-3 p-4">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-background/50 ring-1 ring-border">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="truncate text-lg font-black tabular-nums">{value}</p>
        <p className="truncate text-[11px] uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
      </div>
    </div>
  );
}

function TierPill({
  active,
  onClick,
  label,
  className,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-lg px-2.5 py-1 text-xs font-semibold ring-1 transition",
        active ? "bg-primary/10 ring-primary/40" : "ring-border text-muted-foreground hover:text-foreground",
        className,
      )}
    >
      {label}
    </button>
  );
}
