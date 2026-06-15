"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Clock, Eye, Heart, PlayCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useMounted } from "@/hooks/use-mounted";
import { staggerItem } from "@/features/home/motion";
import { useAcademyStore } from "../academy.store";
import { getLevel, getType, readingTime } from "../constants";
import type { AcademyContent } from "../types";

export function ContentCard({ content }: { content: AcademyContent }) {
  const mounted = useMounted();
  const isFav = useAcademyStore((s) => s.favorites.includes(content.id));
  const progress = useAcademyStore((s) => s.progress[content.id] ?? 0);
  const toggleFavorite = useAcademyStore((s) => s.toggleFavorite);

  const type = getType(content.type);
  const level = getLevel(content.level);
  const TypeIcon = type.icon;
  const minutes = readingTime(content);
  const completed = mounted && progress >= 100;

  return (
    <motion.div variants={staggerItem}>
      <Link
        href={`/academy/${content.slug}`}
        className="glass-card glass-hover group relative flex h-full flex-col overflow-hidden p-0"
      >
        {/* Thumbnail */}
        <div className={cn("relative aspect-[16/9] overflow-hidden bg-gradient-to-br", content.thumbnail)}>
          <div className="absolute inset-0 bg-grid opacity-25" />
          <TypeIcon className="absolute left-1/2 top-1/2 size-10 -translate-x-1/2 -translate-y-1/2 text-white/80 transition-transform group-hover:scale-110" />
          {content.type === "video" && (
            <PlayCircle className="absolute bottom-2 right-2 size-6 text-white/90" />
          )}
          <Badge className="absolute left-2 top-2 gap-1 bg-background/70 text-foreground backdrop-blur">
            <TypeIcon className={cn("size-3", type.accent)} />
            {type.label}
          </Badge>

          {/* Favorite */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleFavorite(content.id);
            }}
            aria-label="Favorilere ekle"
            className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-background/60 backdrop-blur transition-colors hover:bg-background/80"
          >
            <Heart className={cn("size-4", mounted && isFav ? "fill-rose-500 text-rose-500" : "text-white")} />
          </button>

          {/* Progress bar */}
          {mounted && progress > 0 && (
            <div className="absolute inset-x-0 bottom-0 h-1 bg-black/30">
              <div className={cn("h-full", completed ? "bg-success" : "bg-primary")} style={{ width: `${progress}%` }} />
            </div>
          )}
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-4">
          <div className="mb-1.5 flex items-center gap-2">
            <span className={cn("rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ring-1", level.tone)}>
              {level.label}
            </span>
            {completed && (
              <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-success">
                <Check className="size-3" /> Tamamlandı
              </span>
            )}
          </div>
          <h3 className="line-clamp-2 font-semibold leading-tight transition-colors group-hover:text-primary">
            {content.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 flex-1 text-xs text-muted-foreground">
            {content.excerpt}
          </p>
          <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground">
            <span className="truncate">@{content.author}</span>
            <span className="flex shrink-0 items-center gap-2">
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3" />
                {minutes} dk
              </span>
              <span className="inline-flex items-center gap-1">
                <Eye className="size-3" />
                {content.views > 999 ? `${(content.views / 1000).toFixed(1)}k` : content.views}
              </span>
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
