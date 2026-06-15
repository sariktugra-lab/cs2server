import type { LucideIcon } from "lucide-react";
import {
  Home,
  Server,
  Swords,
  Trophy,
  Users,
  Newspaper,
  ShoppingBag,
  GraduationCap,
  Dna,
  Activity,
  Ticket,
} from "lucide-react";

/**
 * Single source of truth for global, static site metadata and navigation.
 * Keep marketing / structural copy here so features stay decoupled from it.
 */
export const siteConfig = {
  name: "Apex Arena",
  shortName: "Apex",
  description:
    "Premium Counter-Strike 2 community platform — matchmaking, ranked ladders, live servers, tournaments and stats.",
  tagline: "The competitive home for Counter-Strike 2.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  ogImage: "/og.png",
  locale: "tr_TR",
  keywords: [
    "Counter-Strike 2",
    "CS2",
    "matchmaking",
    "esports",
    "tournaments",
    "ranked",
    "community",
    "FACEIT alternative",
  ],
  links: {
    twitter: "https://twitter.com/apexarena",
    discord: "https://discord.gg/apexarena",
    github: "https://github.com/apexarena",
    steam: "https://steamcommunity.com/groups/apexarena",
  },
} as const;

export type SiteConfig = typeof siteConfig;

export interface NavItem {
  title: string;
  href: string;
  icon?: LucideIcon;
  description?: string;
  badge?: string;
}

export const mainNav: NavItem[] = [
  { title: "Ana Sayfa", href: "/", icon: Home },
  {
    title: "Sunucular",
    href: "/servers",
    icon: Server,
    description: "Canlı topluluk sunucularına anında bağlan.",
  },
  {
    title: "Maçlar",
    href: "/matches",
    icon: Swords,
    description: "5v5 rekabetçi maç bul ve oluştur.",
    badge: "Live",
  },
  {
    title: "Turnuvalar",
    href: "/tournaments",
    icon: Trophy,
    description: "Ödüllü turnuvalara katıl.",
  },
  {
    title: "Sıralama",
    href: "/leaderboard",
    icon: Users,
    description: "ELO tabanlı küresel sıralama.",
  },
  {
    title: "Battle Pass",
    href: "/battle-pass",
    icon: Ticket,
    description: "Sezon ödülleri, görevler ve başarımlar.",
  },
  {
    title: "Academy",
    href: "/academy",
    icon: GraduationCap,
    description: "Rehberler, videolar ve aim eğitimi.",
  },
  {
    title: "Player DNA",
    href: "/player-dna",
    icon: Dna,
    description: "Oyun tarzı analizi ve radar.",
  },
  {
    title: "Sunucu Merkezi",
    href: "/server-center",
    icon: Activity,
    description: "Gerçek zamanlı sunucu telemetrisi.",
    badge: "Live",
  },
  { title: "Haberler", href: "/news", icon: Newspaper },
  { title: "Mağaza", href: "/store", icon: ShoppingBag },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Platform",
    items: [
      { title: "Sunucular", href: "/servers" },
      { title: "Maçlar", href: "/matches" },
      { title: "Turnuvalar", href: "/tournaments" },
      { title: "Sıralama", href: "/leaderboard" },
    ],
  },
  {
    title: "Topluluk",
    items: [
      { title: "Discord", href: siteConfig.links.discord },
      { title: "Forum", href: "/forum" },
      { title: "Haberler", href: "/news" },
      { title: "Destek", href: "/support" },
    ],
  },
  {
    title: "Şirket",
    items: [
      { title: "Hakkımızda", href: "/about" },
      { title: "Kariyer", href: "/careers" },
      { title: "İletişim", href: "/contact" },
      { title: "Basın", href: "/press" },
    ],
  },
  {
    title: "Yasal",
    items: [
      { title: "Gizlilik", href: "/legal/privacy" },
      { title: "Kullanım Şartları", href: "/legal/terms" },
      { title: "Çerezler", href: "/legal/cookies" },
    ],
  },
];
