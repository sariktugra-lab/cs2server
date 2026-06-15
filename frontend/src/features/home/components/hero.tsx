"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Play, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/container";
import { DiscordIcon, SteamIcon } from "@/components/common/brand-icons";
import { siteConfig } from "@/config/site";
import { env } from "@/config/env";
import { HeroBackground } from "./hero-background";
import { fadeUp } from "../motion";

/**
 * Set to a real asset (e.g. "/videos/hero.mp4") to enable the video backdrop.
 * Left undefined by default so the page ships without a heavy media dependency.
 */
const HERO_VIDEO: string | undefined = undefined;

const STEAM_LOGIN_URL = `${env.NEXT_PUBLIC_API_URL}/auth/steam`;

const highlights = [
  { value: "128", label: "Tick Sunucular" },
  { value: "<10ms", label: "Bölgesel Ping" },
  { value: "7/24", label: "Anti-Cheat" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-24 pb-20 sm:pt-32 sm:pb-28">
      <HeroBackground videoSrc={HERO_VIDEO} poster="/og.png" />

      <Container className="flex flex-col items-center text-center">
        <motion.span
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary shadow-glow"
        >
          <Zap className="size-3.5" />
          Yeni Sezon 1 yayında — ELO sıfırlandı
        </motion.span>

        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-6 max-w-4xl text-balance text-4xl font-black leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl"
        >
          Counter-Strike 2&apos;de{" "}
          <span className="text-gradient">rekabetin merkezi</span>
        </motion.h1>

        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-6 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg"
        >
          {siteConfig.description} Anti-cheat korumalı sunucular, adil eşleştirme
          ve ödüllü turnuvalarla oyununu bir üst seviyeye taşı.
        </motion.p>

        {/* Primary CTAs: Join · Discord · Steam */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-9 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row"
        >
          <Button
            asChild
            size="lg"
            className="group h-12 w-full px-7 text-base sm:w-auto"
          >
            <Link href="/servers">
              <Play className="size-4 fill-current" />
              Sunucuya Katıl
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>

          <Button
            asChild
            size="lg"
            className="h-12 w-full bg-[#5865F2] px-6 text-base text-white hover:bg-[#4752c4] sm:w-auto"
          >
            <a href={siteConfig.links.discord} target="_blank" rel="noreferrer">
              <DiscordIcon className="size-5" />
              Discord&apos;a Katıl
            </a>
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 w-full bg-gradient-to-b from-[#1b2838]/80 to-[#0f1620]/80 px-6 text-base text-white hover:from-[#243447]/90 hover:to-[#16202c]/90 sm:w-auto"
          >
            <a href={STEAM_LOGIN_URL}>
              <SteamIcon className="size-5" />
              Steam ile Giriş
            </a>
          </Button>
        </motion.div>

        {/* Live presence pill */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-7 inline-flex items-center gap-2.5 rounded-full glass px-4 py-2 text-sm"
        >
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-70" />
            <span className="relative inline-flex size-2.5 rounded-full bg-success" />
          </span>
          <span className="font-semibold tabular-nums">1.284</span>
          <span className="text-muted-foreground">oyuncu şu an sahada</span>
        </motion.div>

        {/* Glass highlight chips */}
        <motion.ul
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-10 grid w-full max-w-xl grid-cols-3 gap-3"
        >
          {highlights.map((h) => (
            <li
              key={h.label}
              className="glass-card glass-hover flex flex-col items-center gap-0.5 px-3 py-4"
            >
              <span className="text-xl font-black text-gradient sm:text-2xl">
                {h.value}
              </span>
              <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                {h.label}
              </span>
            </li>
          ))}
        </motion.ul>
      </Container>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center"
      >
        <ChevronDown className="size-5 animate-bounce text-muted-foreground/60" />
      </motion.div>
    </section>
  );
}
