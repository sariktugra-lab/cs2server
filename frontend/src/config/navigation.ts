import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Backpack,
  Crown,
  Dna,
  GraduationCap,
  Home,
  MessagesSquare,
  Newspaper,
  Palette,
  Server,
  ShoppingBag,
  Store,
  Swords,
  Target,
  Ticket,
  Trophy,
  User,
  Users,
  Wallet,
} from "lucide-react";

export interface NavLeaf {
  title: string;
  href: string;
  icon: LucideIcon;
  description: string;
  badge?: string;
}

export interface FeaturedCard {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  gradient: string;
  badge?: string;
  cta: string;
}

export type NavEntry =
  | { kind: "link"; title: string; href: string; icon: LucideIcon }
  | {
      kind: "menu";
      id: string;
      title: string;
      align?: "left" | "right";
      items: NavLeaf[];
      featured: FeaturedCard;
    };

/**
 * Primary navigation information architecture. Mega-menu groups + a featured
 * card per group. Single source of truth for desktop and mobile navs.
 */
export const NAV: NavEntry[] = [
  { kind: "link", title: "Ana Sayfa", href: "/", icon: Home },

  {
    kind: "menu",
    id: "game",
    title: "Oyun",
    align: "left",
    items: [
      { title: "Sunucular", href: "/servers", icon: Server, description: "Topluluk sunucularına anında bağlan" },
      { title: "Maçlar", href: "/matches", icon: Swords, description: "5v5 rekabetçi maç bul", badge: "Live" },
      { title: "Canlı Sunucu", href: "/server-center", icon: Activity, description: "Gerçek zamanlı telemetri", badge: "Live" },
    ],
    featured: {
      title: "Canlı Sunucu Merkezi",
      description: "Oyuncu, ping, FPS, kill feed ve round geçmişi anlık.",
      href: "/server-center",
      icon: Activity,
      gradient: "from-emerald-500/30 to-teal-700/10",
      badge: "Live",
      cta: "Merkezi Aç",
    },
  },

  {
    kind: "menu",
    id: "community",
    title: "Topluluk",
    align: "left",
    items: [
      { title: "Akademi", href: "/academy", icon: GraduationCap, description: "Rehber, video ve aim eğitimi" },
      { title: "Haberler", href: "/news", icon: Newspaper, description: "Güncel duyurular ve güncellemeler" },
      { title: "Forum", href: "/forum", icon: MessagesSquare, description: "Topluluk tartışmaları" },
      { title: "Hall of Fame", href: "/hall-of-fame", icon: Crown, description: "Efsane oyuncular ve rekorlar" },
    ],
    featured: {
      title: "CS2 Academy",
      description: "Smoke/flash setup'ları ve crosshair placement ile seviye atla.",
      href: "/academy",
      icon: GraduationCap,
      gradient: "from-sky-500/30 to-indigo-700/10",
      cta: "Eğitime Başla",
    },
  },

  {
    kind: "menu",
    id: "compete",
    title: "Rekabet",
    align: "left",
    items: [
      { title: "Turnuvalar", href: "/tournaments", icon: Trophy, description: "Ödüllü turnuvalara katıl" },
      { title: "Sıralamalar", href: "/leaderboard", icon: Users, description: "ELO tabanlı küresel sıralama" },
      { title: "Player DNA", href: "/player-dna", icon: Dna, description: "Oyun tarzı analizi ve radar" },
    ],
    featured: {
      title: "Player DNA",
      description: "İstatistiklerinden 10 özellik puanı, AI analiz ve benzer oyuncular.",
      href: "/player-dna",
      icon: Dna,
      gradient: "from-fuchsia-500/30 to-purple-700/10",
      cta: "DNA'nı Gör",
    },
  },

  {
    kind: "menu",
    id: "economy",
    title: "Ekonomi",
    align: "right",
    items: [
      { title: "Battle Pass", href: "/battle-pass", icon: Ticket, description: "Sezon ödülleri ve görevler" },
      { title: "Mağaza", href: "/store", icon: ShoppingBag, description: "VIP, kasalar ve kozmetikler" },
      { title: "Marketplace", href: "/store", icon: Store, description: "Skin al-sat, güvenli takas" },
    ],
    featured: {
      title: "Battle Pass — Sezon 1",
      description: "100 seviye, free + premium hat, sezon görevleri ve efsanevi ödüller.",
      href: "/battle-pass",
      icon: Ticket,
      gradient: "from-amber-500/30 to-orange-700/10",
      badge: "Yeni",
      cta: "Sezona Katıl",
    },
  },

  {
    kind: "menu",
    id: "profile",
    title: "Profil",
    align: "right",
    items: [
      { title: "Profilim", href: "/profile", icon: User, description: "İstatistik, rozet ve geçmiş" },
      { title: "Görevler", href: "/battle-pass", icon: Target, description: "Günlük ve haftalık görevler" },
      { title: "Envanter", href: "/store", icon: Backpack, description: "Sahip olduğun kozmetikler" },
      { title: "Coin Cüzdanı", href: "/store", icon: Wallet, description: "Bakiye ve işlem geçmişi" },
    ],
    featured: {
      title: "Profil Tasarımcısı",
      description: "Banner, çerçeve, tema ve düzeni sürükle-bırak özelleştir.",
      href: "/profile/designer",
      icon: Palette,
      gradient: "from-rose-500/30 to-red-700/10",
      cta: "Tasarla",
    },
  },
];
