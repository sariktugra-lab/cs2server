import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { DnaView } from "@/features/player-dna";

export const metadata: Metadata = buildMetadata({
  title: "Player DNA",
  path: "/player-dna",
  description:
    "Player DNA — istatistiklerinden oyun tarzını analiz eden sistem. Agresiflik, takım oyunu, sniper/support eğilimi, clutch, entry, sabır, risk, utility ve oyun zekâsı puanları, radar grafiği, AI stil analizi, benzer oyuncu önerileri ve haftalık değişim.",
  keywords: ["player dna", "oyun tarzı analizi", "CS2 istatistik", "radar", "AI analiz"],
});

export default function PlayerDnaPage() {
  return <DnaView />;
}
