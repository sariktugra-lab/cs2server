import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Hero } from "@/features/home/components/hero";
import { LiveStatusBar } from "@/features/home/components/live-status-bar";
import { StatCards } from "@/features/home/components/stat-cards";
import { FeatureGrid } from "@/features/home/components/feature-grid";
import { Promos } from "@/features/home/components/promos";
import { TopPlayers } from "@/features/home/components/top-players";
import { ServerPreview } from "@/features/home/components/server-preview";
import { LatestNews } from "@/features/home/components/latest-news";
import { Events } from "@/features/home/components/events";
import { DiscordWidget } from "@/features/home/components/discord-widget";
import { Cta } from "@/features/home/components/cta";

export const metadata: Metadata = buildMetadata({
  path: "/",
  description:
    "Apex Arena — premium Counter-Strike 2 topluluğu. Anti-cheat korumalı 128-tick sunucular, ELO tabanlı eşleştirme, Battle Pass, turnuvalar, canlı istatistikler ve skin marketi.",
  keywords: [
    "CS2 sunucu",
    "Counter-Strike 2 Türkiye",
    "CS2 turnuva",
    "CS2 battle pass",
    "CS2 market",
    "ELO matchmaking",
  ],
});

/**
 * JSON-LD structured data improves rich-result eligibility and entity
 * understanding. Rendered server-side as a non-blocking script.
 */
function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
        sameAs: Object.values(siteConfig.links),
        description: siteConfig.description,
      },
      {
        "@type": "WebSite",
        name: siteConfig.name,
        url: siteConfig.url,
        inLanguage: "tr-TR",
        potentialAction: {
          "@type": "SearchAction",
          target: `${siteConfig.url}/search?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <Hero />
      <LiveStatusBar />
      <StatCards />
      <FeatureGrid />
      <Promos />
      <TopPlayers />
      <ServerPreview />
      <LatestNews />
      <Events />
      <DiscordWidget />
      <Cta />
    </>
  );
}
