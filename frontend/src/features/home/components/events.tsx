"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, Trophy, Users } from "lucide-react";
import { Section, SectionHeading } from "@/components/common/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { UPCOMING_EVENTS } from "../data";
import { staggerContainer, staggerItem } from "../motion";
import type { EventItem } from "../types";

const dateFmt = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
});

const statusStyles: Record<EventItem["status"], string> = {
  "Kayıtlar Açık": "bg-success/15 text-success ring-success/30",
  Yakında: "bg-warning/15 text-warning ring-warning/30",
  Canlı: "bg-destructive/15 text-destructive ring-destructive/30",
};

export function Events() {
  return (
    <Section>
      <div className="mb-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          align="left"
          eyebrow="Takvim"
          title="Etkinlikler"
          description="Yaklaşan turnuvalar, topluluk geceleri ve sezon finalleri."
          className="mb-0"
        />
        <Button asChild variant="outline" className="group shrink-0">
          <Link href="/tournaments">
            Tüm Etkinlikler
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
        {UPCOMING_EVENTS.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </motion.div>
    </Section>
  );
}

function EventCard({ event }: { event: EventItem }) {
  const fillPct = Math.round((event.slots.taken / event.slots.total) * 100);
  const isFull = event.slots.taken >= event.slots.total;

  return (
    <motion.div
      variants={staggerItem}
      className="glass-card glass-hover flex flex-col gap-4 p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <Badge variant="secondary" className="font-medium">
          {event.type}
        </Badge>
        <span
          className={cn(
            "rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1",
            statusStyles[event.status],
          )}
        >
          {event.status}
        </span>
      </div>

      <h3 className="text-balance font-semibold leading-snug">{event.title}</h3>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays className="size-3.5" />
          {dateFmt.format(new Date(event.date))}
        </span>
        {event.prize && (
          <span className="inline-flex items-center gap-1.5 text-primary">
            <Trophy className="size-3.5" />
            {event.prize}
          </span>
        )}
      </div>

      <div className="mt-auto space-y-1.5">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Users className="size-3.5" />
            {event.slots.taken}/{event.slots.total} katılımcı
          </span>
          <span>{fillPct}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-warning transition-all"
            style={{ width: `${fillPct}%` }}
          />
        </div>
      </div>

      <Button size="sm" className="w-full" disabled={isFull}>
        {isFull ? "Kontenjan Doldu" : "Katıl"}
      </Button>
    </motion.div>
  );
}
