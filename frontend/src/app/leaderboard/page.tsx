import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { LeaderboardView } from "@/features/leaderboard";

export const metadata: Metadata = buildMetadata({
  title: "Sıralama",
  path: "/leaderboard",
  description:
    "CS2 liderlik tablosu — Top Kill, Headshot, Playtime, MVP, Rank, XP, Coin ve Klan sıralamaları. Günlük, haftalık, aylık, sezonluk ve tüm zamanlar. Oyuncu karşılaştırma, filtreleme ve canlı güncelleme.",
  keywords: [
    "CS2 sıralama",
    "leaderboard",
    "top kill",
    "oyuncu karşılaştırma",
    "CS2 istatistik",
  ],
});

export default function LeaderboardPage() {
  return <LeaderboardView />;
}
