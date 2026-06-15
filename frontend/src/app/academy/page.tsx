import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { AcademyView } from "@/features/academy";

export const metadata: Metadata = buildMetadata({
  title: "Academy",
  path: "/academy",
  description:
    "CS2 Academy — rehberler, videolar, makaleler, harita analizleri, smoke/flash rehberleri, aim eğitimi ve pozisyon rehberleri. Kategori bazlı içerik, yorum, favori, ilerleme takibi, okuma süresi ve arama.",
  keywords: ["CS2 academy", "rehber", "smoke", "flash", "aim eğitimi", "harita analizi"],
});

export default function AcademyPage() {
  return <AcademyView />;
}
