"use client";

import { motion } from "framer-motion";
import { Hash, Mic, Volume2 } from "lucide-react";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";
import { DiscordIcon } from "@/components/common/brand-icons";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { fadeUp } from "../motion";

const onlineMembers = [
  { name: "ShroudWannabe", status: "online", activity: "Mirage 24/7" },
  { name: "AWP_Sultan", status: "online", activity: "Retake Dust2" },
  { name: "n0scope_tr", status: "idle", activity: "Lobide" },
  { name: "clutchKing", status: "dnd", activity: "Maçta" },
  { name: "EntryFragger", status: "online", activity: "Aim Arena" },
];

const statusColor: Record<string, string> = {
  online: "bg-success",
  idle: "bg-warning",
  dnd: "bg-destructive",
};

const voiceChannels = [
  { name: "Genel", count: 12, icon: Volume2 },
  { name: "5v5 — Takım A", count: 5, icon: Mic },
  { name: "5v5 — Takım B", count: 4, icon: Mic },
];

export function DiscordWidget() {
  return (
    <Container className="py-16 sm:py-20">
      <div className="glass-card relative overflow-hidden p-7 sm:p-10">
        <div className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-[#5865F2]/25 blur-[110px]" />
        <div className="relative grid items-center gap-10 lg:grid-cols-2">
          {/* Pitch */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#5865F2]/15 px-3 py-1 text-xs font-semibold text-[#a8b1ff] ring-1 ring-[#5865F2]/30">
              <DiscordIcon className="size-4" />
              Topluluk Discord
            </span>
            <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Takımını bul, sohbete <span className="text-gradient">katıl</span>
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              28.000+ üyeli topluluğumuzda anlık eşleşme bul, sesli kanallarda
              takıl, turnuva duyurularını ilk sen öğren.
            </p>

            <div className="mt-6 flex items-center gap-6">
              <Stat value="28.4K" label="Üye" />
              <span className="h-8 w-px bg-border" />
              <Stat value="1.9K" label="Çevrimiçi" online />
            </div>

            <Button
              asChild
              size="lg"
              className="mt-7 h-12 bg-[#5865F2] px-7 text-base text-white hover:bg-[#4752c4]"
            >
              <a href={siteConfig.links.discord} target="_blank" rel="noreferrer">
                <DiscordIcon className="size-5" />
                Sunucuya Katıl
              </a>
            </Button>
          </motion.div>

          {/* Widget mock */}
          <motion.div
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="glass-strong rounded-2xl border border-border/60 p-5"
          >
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <span className="flex items-center gap-2 font-semibold">
                <span className="grid size-8 place-items-center rounded-lg bg-[#5865F2] text-white">
                  <DiscordIcon className="size-5" />
                </span>
                {siteConfig.name}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-success">
                <span className="size-2 rounded-full bg-success" />
                1.912 çevrimiçi
              </span>
            </div>

            {/* Voice channels */}
            <div className="mt-3 space-y-1">
              {voiceChannels.map(({ name, count, icon: Icon }) => (
                <div
                  key={name}
                  className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-background/40"
                >
                  <Icon className="size-3.5" />
                  <span className="flex-1 truncate">{name}</span>
                  <span className="font-mono text-xs">{count}</span>
                </div>
              ))}
            </div>

            {/* Online members */}
            <p className="mt-4 flex items-center gap-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              <Hash className="size-3" />
              Çevrimiçi — {onlineMembers.length}
            </p>
            <ul className="mt-2 space-y-1">
              {onlineMembers.map((m) => (
                <li
                  key={m.name}
                  className="flex items-center gap-2.5 rounded-md px-2 py-1.5 hover:bg-background/40"
                >
                  <span className="relative">
                    <span className="grid size-7 place-items-center rounded-full bg-gradient-to-br from-slate-500 to-slate-700 text-[10px] font-bold text-white">
                      {m.name.slice(0, 2).toUpperCase()}
                    </span>
                    <span
                      className={cn(
                        "absolute -bottom-0.5 -right-0.5 size-3 rounded-full ring-2 ring-card",
                        statusColor[m.status],
                      )}
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">
                      {m.name}
                    </span>
                    <span className="block truncate text-[11px] text-muted-foreground">
                      {m.activity}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </Container>
  );
}

function Stat({
  value,
  label,
  online,
}: {
  value: string;
  label: string;
  online?: boolean;
}) {
  return (
    <div>
      <p className="flex items-center gap-1.5 text-2xl font-black">
        {online && <span className="size-2.5 rounded-full bg-success" />}
        {value}
      </p>
      <p className="text-xs uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
    </div>
  );
}
