"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { Section, SectionHeading } from "@/components/common/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { LATEST_NEWS } from "../data";
import { staggerContainer, staggerItem } from "../motion";
import type { NewsItem } from "../types";

const dateFmt = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function LatestNews() {
  return (
    <Section>
      <div className="mb-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          align="left"
          eyebrow="Güncel"
          title="Son Haberler"
          description="Platformdan duyurular, güncellemeler ve turnuva haberleri."
          className="mb-0"
        />
        <Button asChild variant="outline" className="group shrink-0">
          <Link href="/news">
            Tüm Haberler
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-5 md:grid-cols-3"
      >
        {LATEST_NEWS.map((item) => (
          <NewsCard key={item.id} item={item} />
        ))}
      </motion.div>
    </Section>
  );
}

function NewsCard({ item }: { item: NewsItem }) {
  return (
    <motion.article variants={staggerItem}>
      <Link
        href={`/news/${item.slug}`}
        className="glass-card glass-hover group flex h-full flex-col overflow-hidden p-0"
      >
        {/* Cover (gradient placeholder until real imagery) */}
        <div
          className={cn(
            "relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br",
            item.accent,
          )}
        >
          <div className="absolute inset-0 bg-grid opacity-40" />
          <Badge className="absolute left-3 top-3 bg-background/70 text-foreground backdrop-blur">
            {item.category}
          </Badge>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-balance font-semibold leading-snug transition-colors group-hover:text-primary">
            {item.title}
          </h3>
          <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted-foreground">
            {item.excerpt}
          </p>
          <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
            <time dateTime={item.date}>{dateFmt.format(new Date(item.date))}</time>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3.5" />
              {item.readingMinutes} dk okuma
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
