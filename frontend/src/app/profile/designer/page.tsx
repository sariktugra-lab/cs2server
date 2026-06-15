import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { DesignerView } from "@/features/profile-designer";

export const metadata: Metadata = buildMetadata({
  title: "Profil Tasarımcısı",
  path: "/profile/designer",
  description:
    "Gelişmiş profil tasarımcısı — banner, arka plan, avatar çerçevesi, tema rengi, yazı tipi, kart düzeni, rozet dizilimi, achievement ve koleksiyon vitrini, favori silah/harita ve kişisel slogan. Sürükle-bırak düzenleme, canlı önizleme ve otomatik kayıt.",
  keywords: ["profil tasarımcısı", "özelleştirme", "drag and drop", "CS2 profil"],
});

export default function ProfileDesignerPage() {
  return <DesignerView />;
}
