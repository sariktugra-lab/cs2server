"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  Clock,
  Eye,
  Heart,
  Lightbulb,
  RotateCcw,
} from "lucide-react";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useMounted } from "@/hooks/use-mounted";
import { useAcademyLibrary, useAcademyStore } from "../academy.store";
import { getCategory, getLevel, getType, readingTime } from "../constants";
import type { AcademyContent, ContentBlock } from "../types";
import { CommentsSection } from "./comments-section";

const dateFmt = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function ContentDetail({ slug }: { slug: string }) {
  const mounted = useMounted();
  const library = useAcademyLibrary();
  const content = library.find((c) => c.slug === slug);

  if (!content) {
    // Custom (admin-added) content only exists client-side; show a neutral
    // placeholder until mounted so SSR and first client render match.
    if (!mounted) {
      return (
        <Container className="py-10">
          <div className="glass-card h-72 animate-pulse rounded-2xl" />
        </Container>
      );
    }
    return (
      <Container className="py-20 text-center">
        <p className="text-lg font-semibold">İçerik bulunamadı</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Bu içerik yayından kaldırılmış veya taşınmış olabilir.
        </p>
        <Button asChild variant="outline" className="mt-6">
          <Link href="/academy">
            <ArrowLeft className="size-4" /> Academy&apos;e dön
          </Link>
        </Button>
      </Container>
    );
  }

  return <ContentBody content={content} mounted={mounted} />;
}

function ContentBody({
  content,
  mounted,
}: {
  content: AcademyContent;
  mounted: boolean;
}) {
  const isFav = useAcademyStore((s) => s.favorites.includes(content.id));
  const progress = useAcademyStore((s) => s.progress[content.id] ?? 0);
  const toggleFavorite = useAcademyStore((s) => s.toggleFavorite);
  const bumpProgress = useAcademyStore((s) => s.bumpProgress);
  const markComplete = useAcademyStore((s) => s.markComplete);
  const resetProgress = useAcademyStore((s) => s.resetProgress);

  const type = getType(content.type);
  const level = getLevel(content.level);
  const category = getCategory(content.category);
  const TypeIcon = type.icon;
  const minutes = readingTime(content);
  const articleRef = useRef<HTMLDivElement>(null);

  // Scroll-based reading progress (skipped for video).
  useEffect(() => {
    if (content.type === "video") return;
    const el = articleRef.current;
    if (!el) return;
    const onScroll = () => {
      const scrolled = window.scrollY + window.innerHeight - el.offsetTop;
      const pct = Math.max(0, Math.min(100, (scrolled / el.offsetHeight) * 100));
      bumpProgress(content.id, pct);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [content.id, content.type, bumpProgress]);

  const completed = mounted && progress >= 100;

  return (
    <Container className="max-w-3xl py-8 sm:py-10">
      <Button asChild variant="ghost" size="sm" className="mb-4 gap-1.5">
        <Link href="/academy">
          <ArrowLeft className="size-4" /> Academy
        </Link>
      </Button>

      {/* Hero */}
      <div className={cn("relative mb-5 flex aspect-[2.6/1] items-end overflow-hidden rounded-2xl bg-gradient-to-br p-5", content.thumbnail)}>
        <div className="absolute inset-0 bg-grid opacity-25" />
        <TypeIcon className="absolute right-5 top-5 size-12 text-white/40" />
        <div className="relative flex flex-wrap gap-2">
          <Badge className="gap-1 bg-background/70 backdrop-blur">
            <TypeIcon className={cn("size-3", type.accent)} /> {type.label}
          </Badge>
          <Badge variant="secondary">{category.label}</Badge>
          <span className={cn("rounded-md bg-background/70 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider ring-1 backdrop-blur", level.tone)}>
            {level.label}
          </span>
        </div>
      </div>

      <h1 className="text-2xl font-black tracking-tight sm:text-3xl">{content.title}</h1>

      {/* Meta */}
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
        <span>@{content.author}</span>
        <span className="inline-flex items-center gap-1">
          <Clock className="size-3.5" /> {minutes} dk {content.type === "video" ? "video" : "okuma"}
        </span>
        <span className="inline-flex items-center gap-1">
          <Eye className="size-3.5" /> {content.views.toLocaleString("tr-TR")}
        </span>
        <span className="inline-flex items-center gap-1">
          <CalendarDays className="size-3.5" /> {dateFmt.format(new Date(content.createdAt))}
        </span>
      </div>

      {/* Action bar */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Button
          variant={mounted && isFav ? "default" : "outline"}
          size="sm"
          onClick={() => toggleFavorite(content.id)}
          className="gap-1.5"
        >
          <Heart className={cn("size-4", mounted && isFav && "fill-current")} />
          {mounted && isFav ? "Favoride" : "Favorile"}
        </Button>
        {completed ? (
          <Button variant="outline" size="sm" onClick={() => resetProgress(content.id)} className="gap-1.5">
            <RotateCcw className="size-4" /> Sıfırla
          </Button>
        ) : (
          <Button size="sm" onClick={() => { markComplete(content.id); toast.success("Tamamlandı olarak işaretlendi!"); }} className="gap-1.5">
            <Check className="size-4" /> {content.type === "video" ? "İzledim" : "Tamamla"}
          </Button>
        )}
        {mounted && progress > 0 && (
          <span className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
            İlerleme
            <span className="h-1.5 w-24 overflow-hidden rounded-full bg-muted">
              <span className={cn("block h-full", completed ? "bg-success" : "bg-primary")} style={{ width: `${progress}%` }} />
            </span>
            <span className="font-mono">{progress}%</span>
          </span>
        )}
      </div>

      {/* Body */}
      <article ref={articleRef} className="mt-6 space-y-4">
        {content.body.map((block, i) => (
          <Block key={i} block={block} />
        ))}
      </article>

      <div className="mt-8">
        <CommentsSection contentId={content.id} />
      </div>
    </Container>
  );
}

function Block({ block }: { block: ContentBlock }) {
  if (block.kind === "h") {
    return <h2 className="pt-2 text-lg font-bold">{block.text}</h2>;
  }
  if (block.kind === "tip") {
    return (
      <div className="flex gap-2.5 rounded-xl bg-primary/8 p-3.5 ring-1 ring-primary/20">
        <Lightbulb className="mt-0.5 size-4 shrink-0 text-primary" />
        <p className="text-sm text-foreground/90">{block.text}</p>
      </div>
    );
  }
  if (block.kind === "step") {
    return (
      <div className="flex gap-2.5">
        <span className="mt-1 size-2 shrink-0 rounded-full bg-primary" />
        <p className="text-sm leading-relaxed text-muted-foreground">{block.text}</p>
      </div>
    );
  }
  return <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{block.text}</p>;
}
