import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { ProfileDashboard } from "@/features/profile";

export const metadata: Metadata = buildMetadata({
  title: "Profil",
  path: "/profile",
  description:
    "Oyuncu profili — istatistikler, K/D, HS%, ELO grafikleri, rozetler, başarımlar, envanter, Battle Pass ilerlemesi ve daha fazlası.",
});

export default function ProfilePage() {
  return <ProfileDashboard />;
}
