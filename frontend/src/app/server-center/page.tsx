import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { ServerCenterView } from "@/features/server-center";

export const metadata: Metadata = buildMetadata({
  title: "Sunucu Merkezi",
  path: "/server-center",
  description:
    "Gerçek zamanlı sunucu merkezi — anlık oyuncu sayısı, harita, skor, ping, FPS, tickrate, CPU/RAM, uptime, round bilgisi, kill feed, MVP, son bağlananlar ve sunucu/harita/oyuncu geçmişi. Socket.io ile canlı.",
  keywords: ["CS2 sunucu", "canlı dashboard", "server status", "kill feed", "socket.io"],
});

export default function ServerCenterPage() {
  return <ServerCenterView />;
}
