"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Crown,
  Flame,
  Gem,
  Lock,
  Medal,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Target,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Section, SectionHeading } from "@/components/common/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { staggerContainer, staggerItem } from "../motion";

const BP_TIER = 42;
const BP_MAX = 100;
const BP_XP = 7320;
const BP_XP_NEXT = 10000;

const bpRewards: { icon: LucideIcon; label: string }[] = [
  { icon: Gem, label: "Karambit | Fade" },
  { icon: Sparkles, label: "Sticker Capsule" },
  { icon: Crown, label: "Sezon Rozeti" },
  { icon: Flame, label: "Graffiti Seti" },
];

const achievements: { icon: LucideIcon; unlocked: boolean }[] = [
  { icon: Target, unlocked: true },
  { icon: Medal, unlocked: true },
  { icon: ShieldCheck, unlocked: true },
  { icon: Star, unlocked: false },
  { icon: Award, unlocked: false },
  { icon: Crown, unlocked: false },
];

const marketItems = [
  { name: "AWP | Dragon Lore", rarity: "Gizli", price: "₺12.400", accent: "from-rose-500/30 to-red-700/10" },
  { name: "★ Karambit | Fade", rarity: "Olağanüstü", price: "₺9.800", accent: "from-amber-400/30 to-orange-600/10" },
  { name: "AK-47 | Redline", rarity: "Sınıflandırılmış", price: "₺640", accent: "from-sky-500/30 to-indigo-700/10" },
];

export function Promos() {
  const bpPct = Math.round((BP_TIER / BP_MAX) * 100);
  const xpPct = Math.round((BP_XP / BP_XP_NEXT) * 100);

  return (
    <Section>
      <SectionHeading
        eyebrow="Keşfet"
        title="İlerle, kazan, koleksiyon yap"
        description="Battle Pass ödülleri, başarımlar ve binlerce skinin döndüğü pazar — hepsi tek platformda."
        className="mb-12"
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-5 lg:grid-cols-3 lg:grid-rows-2"
      >
        {/* Battle Pass — featured */}
        <motion.div
          variants={staggerItem}
          className="glass-card glass-hover relative flex flex-col justify-between overflow-hidden p-7 lg:col-span-2 lg:row-span-2 sm:p-9"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-primary/20 blur-[100px]" />
          <div className="relative">
            <div className="flex items-center justify-between gap-3">
              <Badge className="bg-primary/15 text-primary ring-1 ring-primary/25">
                <Zap className="mr-1 size-3" />
                Sezon 1 · Ignition
              </Badge>
              <span className="text-sm font-semibold text-muted-foreground">
                Tier{" "}
                <span className="font-mono text-foreground">
                  {BP_TIER}
                  <span className="text-muted-foreground">/{BP_MAX}</span>
                </span>
              </span>
            </div>

            <h3 className="mt-5 max-w-md text-balance text-2xl font-bold sm:text-3xl">
              Battle Pass ile her maç bir <span className="text-gradient">ödül</span>
            </h3>
            <p className="mt-3 max-w-md text-sm text-muted-foreground">
              100 seviye boyunca özel skinler, çıkartmalar, rozetler ve coin
              kazançları. Premium hattı aç, ödüllerini ikiye katla.
            </p>

            {/* Progress */}
            <div className="mt-7 space-y-2">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Sezon ilerlemesi</span>
                <span className="font-mono">{bpPct}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary via-warning to-primary"
                  style={{ width: `${bpPct}%` }}
                />
              </div>
              <div className="flex justify-between font-mono text-[11px] text-muted-foreground">
                <span>{BP_XP.toLocaleString("tr-TR")} XP</span>
                <span>
                  Sonraki tier&apos;a {(BP_XP_NEXT - BP_XP).toLocaleString("tr-TR")} XP ({xpPct}%)
                </span>
              </div>
            </div>
          </div>

          <div className="relative mt-8">
            <div className="flex flex-wrap gap-2">
              {bpRewards.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-background/50 px-2.5 py-1.5 text-xs ring-1 ring-border"
                >
                  <Icon className="size-3.5 text-primary" />
                  {label}
                </span>
              ))}
            </div>
            <Button asChild className="group mt-6">
              <Link href="/battle-pass">
                Battle Pass&apos;i Keşfet
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          variants={staggerItem}
          className="glass-card glass-hover flex flex-col gap-4 p-7"
        >
          <div className="flex items-center justify-between">
            <span className="grid size-11 place-items-center rounded-xl bg-chart-3/12 ring-1 ring-chart-3/25">
              <Award className="size-5.5 text-chart-3" />
            </span>
            <span className="text-right text-sm">
              <span className="block font-mono text-lg font-black text-gradient">
                34/128
              </span>
              <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
                Açıldı
              </span>
            </span>
          </div>
          <div>
            <h3 className="font-semibold">Başarımlar</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Combat, objektif ve koleksiyon başarımlarıyla puan topla.
            </p>
          </div>
          <div className="grid grid-cols-6 gap-2">
            {achievements.map(({ icon: Icon, unlocked }, i) => (
              <span
                key={i}
                className={cn(
                  "grid aspect-square place-items-center rounded-lg ring-1",
                  unlocked
                    ? "bg-primary/12 text-primary ring-primary/25"
                    : "bg-muted/50 text-muted-foreground/50 ring-border",
                )}
              >
                {unlocked ? (
                  <Icon className="size-4" />
                ) : (
                  <Lock className="size-3.5" />
                )}
              </span>
            ))}
          </div>
          <Button asChild variant="outline" size="sm" className="group mt-auto">
            <Link href="/achievements">
              Tümünü Gör
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </motion.div>

        {/* Market */}
        <motion.div
          variants={staggerItem}
          className="glass-card glass-hover flex flex-col gap-4 p-7"
        >
          <div className="flex items-center justify-between">
            <span className="grid size-11 place-items-center rounded-xl bg-chart-4/12 ring-1 ring-chart-4/25">
              <ShoppingBag className="size-5.5 text-chart-4" />
            </span>
            <Badge variant="secondary">2.4K ilan</Badge>
          </div>
          <div>
            <h3 className="font-semibold">Market</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Skinleri al-sat, koleksiyonunu büyüt. Güvenli takas garantisi.
            </p>
          </div>
          <ul className="space-y-2">
            {marketItems.map((item) => (
              <li
                key={item.name}
                className="flex items-center gap-3 rounded-lg bg-background/40 p-2 ring-1 ring-border"
              >
                <span
                  className={cn(
                    "size-9 shrink-0 rounded-md bg-gradient-to-br ring-1 ring-white/10",
                    item.accent,
                  )}
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium">{item.name}</p>
                  <p className="text-[11px] text-muted-foreground">{item.rarity}</p>
                </div>
                <span className="shrink-0 font-mono text-xs font-bold text-primary">
                  {item.price}
                </span>
              </li>
            ))}
          </ul>
          <Button asChild variant="outline" size="sm" className="group mt-auto">
            <Link href="/store">
              Mağazaya Git
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </motion.div>
      </motion.div>
    </Section>
  );
}
