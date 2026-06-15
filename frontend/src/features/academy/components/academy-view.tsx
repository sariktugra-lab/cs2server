"use client";

import { useMemo, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Heart, LayoutGrid, Shield, TrendingUp } from "lucide-react";
import { Container } from "@/components/common/container";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMounted } from "@/hooks/use-mounted";
import { staggerContainer } from "@/features/home/motion";
import { useAcademyLibrary, useAcademyStore } from "../academy.store";
import { getType } from "../constants";
import { ContentCard } from "./content-card";
import { ContentFilters, type FilterState } from "./content-filters";
import { ProgressOverview } from "./progress-overview";
import { AdminPanel } from "./admin-panel";

const DEFAULT_FILTER: FilterState = { search: "", type: "all", category: "all", level: "all" };

export function AcademyView() {
  const mounted = useMounted();
  const library = useAcademyLibrary();
  const favorites = useAcademyStore((s) => s.favorites);
  const [tab, setTab] = useState("explore");
  const [filter, setFilter] = useState<FilterState>(DEFAULT_FILTER);

  const published = useMemo(() => library.filter((c) => c.published), [library]);

  const filtered = useMemo(() => {
    const q = filter.search.trim().toLowerCase();
    return published.filter((c) => {
      if (filter.type !== "all" && c.type !== filter.type) return false;
      if (filter.category !== "all" && c.category !== filter.category) return false;
      if (filter.level !== "all" && c.level !== filter.level) return false;
      if (q) {
        const hay = `${c.title} ${c.excerpt} ${c.author} ${c.tags.join(" ")} ${getType(c.type).label}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [published, filter]);

  const favContent = useMemo(
    () => published.filter((c) => favorites.includes(c.id)),
    [published, favorites],
  );

  return (
    <Container className="py-8 sm:py-10">
      {/* Header */}
      <div className="mb-6">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary ring-1 ring-primary/20">
          <GraduationCap className="size-3.5" />
          Academy
        </span>
        <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
          CS2 <span className="text-gradient">Akademi</span>
        </h1>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
          Rehberler, videolar, harita analizleri, smoke/flash ve aim eğitimleriyle oyununu geliştir.
        </p>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 bg-transparent p-0">
          <TabTrig value="explore" icon={<LayoutGrid className="size-4" />} label="Keşfet" />
          <TabTrig value="favorites" icon={<Heart className="size-4" />} label={`Favorilerim${mounted && favorites.length ? ` (${favorites.length})` : ""}`} />
          <TabTrig value="progress" icon={<TrendingUp className="size-4" />} label="İlerlemem" />
          <TabTrig value="admin" icon={<Shield className="size-4" />} label="Admin" />
        </TabsList>

        {/* Explore */}
        <TabsContent value="explore" className="mt-6 space-y-6">
          <ContentFilters value={filter} onChange={(patch) => setFilter((f) => ({ ...f, ...patch }))} />
          <p className="text-xs text-muted-foreground">{filtered.length} içerik bulundu</p>
          {filtered.length === 0 ? (
            <div className="glass-card p-12 text-center text-sm text-muted-foreground">
              Aramana uygun içerik bulunamadı.
            </div>
          ) : (
            <motion.div
              key={`${filter.type}-${filter.category}-${filter.level}-${filter.search}`}
              variants={staggerContainer}
              initial="hidden"
              animate="show"
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((c) => (
                <ContentCard key={c.id} content={c} />
              ))}
            </motion.div>
          )}
        </TabsContent>

        {/* Favorites */}
        <TabsContent value="favorites" className="mt-6">
          {!mounted ? (
            <div className="glass-card h-48 animate-pulse" />
          ) : favContent.length === 0 ? (
            <div className="glass-card p-12 text-center text-sm text-muted-foreground">
              Henüz favori içeriğin yok. Kartlardaki ♥ ile ekle.
            </div>
          ) : (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="show"
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {favContent.map((c) => (
                <ContentCard key={c.id} content={c} />
              ))}
            </motion.div>
          )}
        </TabsContent>

        {/* Progress */}
        <TabsContent value="progress" className="mt-6">
          <ProgressOverview />
        </TabsContent>

        {/* Admin */}
        <TabsContent value="admin" className="mt-6">
          <AdminPanel />
        </TabsContent>
      </Tabs>
    </Container>
  );
}

function TabTrig({
  value,
  icon,
  label,
}: {
  value: string;
  icon: ReactNode;
  label: string;
}) {
  return (
    <TabsTrigger
      value={value}
      className="flex-none gap-2 rounded-xl border border-transparent px-4 py-2 data-[state=active]:border-primary/30 data-[state=active]:bg-primary/10"
    >
      {icon}
      {label}
    </TabsTrigger>
  );
}
