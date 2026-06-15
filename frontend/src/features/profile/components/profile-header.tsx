"use client";

import { motion } from "framer-motion";
import {
  BadgeCheck,
  CalendarDays,
  MapPin,
  Palette,
  Pencil,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { SocialLinks } from "./social-links";
import { getBanner, getFrame, type ProfileCustomization } from "../customization";
import type { PlayerProfile } from "../types";

const memberFmt = new Intl.DateTimeFormat("tr-TR", {
  month: "long",
  year: "numeric",
});

interface ProfileHeaderProps {
  profile: PlayerProfile;
  customization: ProfileCustomization;
  onCustomize: (tab?: "banner" | "frame" | "theme") => void;
}

export function ProfileHeader({
  profile,
  customization,
  onCustomize,
}: ProfileHeaderProps) {
  const banner = getBanner(customization.bannerId);
  const frame = getFrame(customization.frameId);
  const initials = profile.displayName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const xpPct = Math.round((profile.xp / profile.xpForNext) * 100);

  return (
    <div className="glass-card overflow-hidden p-0">
      {/* Banner */}
      <div className={cn("relative h-40 w-full sm:h-52", banner.className)}>
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div
          className="absolute inset-0"
          style={
            profile.bannerUrl
              ? {
                  backgroundImage: `url(${profile.bannerUrl})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }
              : undefined
          }
        />
        <Button
          size="sm"
          variant="outline"
          onClick={() => onCustomize("banner")}
          className="absolute right-3 top-3 bg-background/60 backdrop-blur"
        >
          <Palette className="size-4" />
          <span className="hidden sm:inline">Banner Değiştir</span>
        </Button>
      </div>

      {/* Identity row */}
      <div className="relative px-5 pb-5 sm:px-8 sm:pb-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            {/* Avatar + frame */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="relative -mt-14 shrink-0 sm:-mt-20"
            >
              <div
                className={cn(
                  "grid size-28 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-primary/40 to-chart-2/30 text-3xl font-black text-white sm:size-32",
                  frame.ring,
                )}
                style={
                  profile.steamAvatarUrl || profile.avatarUrl
                    ? {
                        backgroundImage: `url(${profile.steamAvatarUrl ?? profile.avatarUrl})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }
                    : undefined
                }
              >
                {!profile.steamAvatarUrl && !profile.avatarUrl && initials}
              </div>

              {/* Online dot */}
              {profile.online && (
                <span className="absolute bottom-1 right-1 flex size-5 items-center justify-center rounded-full bg-card ring-2 ring-card">
                  <span className="size-3 rounded-full bg-success" />
                </span>
              )}

              {/* Level pill */}
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-0.5 text-xs font-black text-primary-foreground shadow-glow">
                LV {profile.level}
              </span>
            </motion.div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="truncate text-2xl font-black tracking-tight sm:text-3xl">
                  {profile.displayName}
                </h1>
                <BadgeCheck className="size-5 shrink-0 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">
                @{profile.username}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Badge className="bg-primary/15 text-primary ring-1 ring-primary/25">
                  {profile.title}
                </Badge>
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="size-3.5" />
                  {profile.region} · {profile.country}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <CalendarDays className="size-3.5" />
                  {memberFmt.format(new Date(profile.memberSince))} tarihinden beri
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <Button variant="outline" onClick={() => onCustomize("frame")}>
              <Palette className="size-4" />
              Özelleştir
            </Button>
            <Button>
              <Pencil className="size-4" />
              Profili Düzenle
            </Button>
          </div>
        </div>

        {/* Bio + socials + XP */}
        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
          <p className="max-w-2xl text-sm text-muted-foreground">{profile.bio}</p>
          <SocialLinks links={profile.socials} className="lg:justify-end" />
        </div>

        {/* Level XP bar */}
        <div className="mt-5">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Seviye {profile.level}</span>
            <span className="font-mono">
              {profile.xp.toLocaleString("tr-TR")} /{" "}
              {profile.xpForNext.toLocaleString("tr-TR")} XP
            </span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-muted">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-primary to-warning"
              initial={{ width: 0 }}
              animate={{ width: `${xpPct}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
