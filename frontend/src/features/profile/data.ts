import {
  Award,
  Crosshair,
  Crown,
  Flame,
  Medal,
  Shield,
  Skull,
  Star,
  Swords,
  Target,
  Timer,
  Zap,
} from "lucide-react";
import type { PlayerProfile } from "./types";

/** Demo profile. Replace with live API data (`/players/:id`) when wired. */
export const MOCK_PROFILE: PlayerProfile = {
  id: "1",
  username: "noscope_ninja",
  displayName: "NoScope Ninja",
  title: "Global Elite",
  bio: "AWP main · EU-West · 2.1K saat · Sezon 1 finalisti. Clutch or kick. Takım arıyorum — DM Discord.",
  region: "EU-West",
  country: "TR",
  memberSince: "2024-03-14",
  online: true,

  socials: {
    steam: "https://steamcommunity.com/id/noscopeninja",
    discord: "https://discord.gg/apexarena",
    instagram: "https://instagram.com/noscopeninja",
    youtube: "https://youtube.com/@noscopeninja",
    twitch: "https://twitch.tv/noscopeninja",
  },

  level: 87,
  xp: 18450,
  xpForNext: 24000,
  rankTier: "Global Elite",
  rankPoints: 3284,
  coins: 142850,
  battlePass: {
    season: 1,
    tier: 64,
    maxTier: 100,
    xp: 7320,
    xpForNext: 10000,
    premium: true,
  },

  kd: 1.84,
  hsPct: 62,
  winRate: 68,
  playtimeHours: 2147,
  matchesPlayed: 1934,
  matchesWon: 1315,
  bestWeapon: { name: "AWP", kills: 18420 },
  bestMap: { name: "de_mirage", winRate: 74 },

  eloHistory: [2480, 2510, 2495, 2560, 2620, 2680, 2740, 2810, 2890, 2960, 3050, 3180, 3284],
  weaponUsage: [
    { weapon: "AWP", kills: 18420 },
    { weapon: "AK-47", kills: 9240 },
    { weapon: "M4A1-S", kills: 6110 },
    { weapon: "Deagle", kills: 3050 },
    { weapon: "USP-S", kills: 1980 },
  ],

  recentMatches: [
    { id: "m1", map: "de_mirage", mode: "Competitive", result: "win", scoreA: 16, scoreB: 11, kills: 28, deaths: 14, assists: 6, hsPct: 64, mvp: true, playedAt: "2026-06-12T20:10:00Z" },
    { id: "m2", map: "de_inferno", mode: "Competitive", result: "win", scoreA: 16, scoreB: 9, kills: 24, deaths: 12, assists: 4, hsPct: 58, mvp: false, playedAt: "2026-06-12T18:30:00Z" },
    { id: "m3", map: "de_nuke", mode: "Wingman", result: "loss", scoreA: 7, scoreB: 16, kills: 15, deaths: 18, assists: 3, hsPct: 47, mvp: false, playedAt: "2026-06-11T22:05:00Z" },
    { id: "m4", map: "de_ancient", mode: "Competitive", result: "win", scoreA: 16, scoreB: 14, kills: 31, deaths: 19, assists: 8, hsPct: 61, mvp: true, playedAt: "2026-06-11T19:40:00Z" },
    { id: "m5", map: "de_dust2", mode: "Competitive", result: "draw", scoreA: 15, scoreB: 15, kills: 22, deaths: 21, assists: 5, hsPct: 55, mvp: false, playedAt: "2026-06-10T21:15:00Z" },
  ],

  badges: [
    { id: "b1", name: "Sezon 1 Finalisti", description: "Sezon 1 finaline kaldı", icon: Crown, tone: "text-amber-400 ring-amber-400/30", earnedAt: "2026-05-30" },
    { id: "b2", name: "Clutch Master", description: "100 clutch kazandı", icon: Flame, tone: "text-rose-400 ring-rose-400/30", earnedAt: "2026-04-18" },
    { id: "b3", name: "Sharpshooter", description: "%60+ HS oranı", icon: Crosshair, tone: "text-sky-400 ring-sky-400/30", earnedAt: "2026-03-22" },
    { id: "b4", name: "Veteran", description: "2000+ saat oynadı", icon: Shield, tone: "text-emerald-400 ring-emerald-400/30", earnedAt: "2026-02-10" },
    { id: "b5", name: "MVP Makinesi", description: "250 MVP aldı", icon: Star, tone: "text-fuchsia-400 ring-fuchsia-400/30", earnedAt: "2026-01-05" },
    { id: "b6", name: "Early Adopter", description: "İlk 1000 üyeden biri", icon: Zap, tone: "text-primary ring-primary/30", earnedAt: "2024-03-14" },
  ],

  achievements: [
    { id: "a1", name: "Headhunter", description: "10.000 headshot", icon: Target, points: 100, rarityPct: 8.2, unlockedAt: "2026-05-01" },
    { id: "a2", name: "AWP God", description: "AWP ile 15.000 kill", icon: Skull, points: 150, rarityPct: 3.4, unlockedAt: "2026-04-12" },
    { id: "a3", name: "Ace Hunter", description: "50 ace yap", icon: Swords, points: 120, rarityPct: 5.1, unlockedAt: "2026-03-08" },
    { id: "a4", name: "Bomb Expert", description: "500 bomba imhası", icon: Medal, points: 80, rarityPct: 12.6, unlockedAt: "2026-02-20" },
    { id: "a5", name: "Untouchable", description: "Ölmeden 30 round kazan", icon: Award, points: 200, rarityPct: 1.2, unlockedAt: null, progress: { current: 23, target: 30 } },
    { id: "a6", name: "Marathon", description: "3000 saat oyna", icon: Timer, points: 90, rarityPct: 4.8, unlockedAt: null, progress: { current: 2147, target: 3000 } },
  ],

  inventory: [
    { id: "i1", name: "Dragon Lore", weapon: "AWP", rarity: "covert", float: 0.04, price: 124000, equipped: true, statTrak: true },
    { id: "i2", name: "Fade", weapon: "★ Karambit", rarity: "rare", float: 0.02, price: 98000, equipped: true },
    { id: "i3", name: "Redline", weapon: "AK-47", rarity: "classified", float: 0.21, price: 2400 },
    { id: "i4", name: "Hyper Beast", weapon: "M4A1-S", rarity: "covert", float: 0.16, price: 5400, statTrak: true },
    { id: "i5", name: "Water Elemental", weapon: "Glock-18", rarity: "restricted", float: 0.11, price: 820 },
    { id: "i6", name: "Asiimov", weapon: "AWP", rarity: "covert", float: 0.28, price: 3200 },
    { id: "i7", name: "Pandora's Box", weapon: "★ Gloves", rarity: "rare", float: 0.34, price: 88000 },
    { id: "i8", name: "Neo-Noir", weapon: "USP-S", rarity: "classified", float: 0.08, price: 1100 },
  ],

  favorites: {
    maps: ["de_mirage", "de_inferno", "de_ancient"],
    weapons: ["AWP", "AK-47", "Deagle"],
  },
};
