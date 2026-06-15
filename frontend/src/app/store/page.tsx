import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { EconomyView } from "@/features/economy";

export const metadata: Metadata = buildMetadata({
  title: "Mağaza",
  path: "/store",
  description:
    "Coin mağazası — VIP, Premium, nick/chat renkleri, avatar çerçeveleri, banner, trail, efekt, müzik kiti, loot box ve kasa anahtarları. Coin cüzdanı, transfer, günlük ödül, envanter ve satın alma geçmişi.",
  keywords: ["CS2 mağaza", "coin", "loot box", "skin market", "VIP"],
});

export default function StorePage() {
  return <EconomyView />;
}
