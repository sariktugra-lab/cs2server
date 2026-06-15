import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { BattlePassView } from "@/features/battlepass";

export const metadata: Metadata = buildMetadata({
  title: "Battle Pass",
  path: "/battle-pass",
  description:
    "100 seviyelik Battle Pass — ücretsiz ve premium ödüller, XP sistemi, günlük/haftalık/aylık/topluluk/klan/özel görevler, sezon geri sayımı ve 100+ başarım (Bronz/Gümüş/Altın/Elmas, gizli ve sır başarımlar).",
  keywords: ["battle pass", "CS2 sezon", "görevler", "başarımlar", "XP", "ödüller"],
});

export default function BattlePassPage() {
  return <BattlePassView />;
}
