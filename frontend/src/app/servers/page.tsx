import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/common/container";
import { PageHeader } from "@/components/common/page-header";
import { ServerCard, MOCK_SERVERS } from "@/features/servers";

export const metadata: Metadata = buildMetadata({
  title: "Sunucular",
  description:
    "Apex Arena topluluk sunucularına göz at ve düşük ping ile anında bağlan.",
  path: "/servers",
});

export default function ServersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Topluluk"
        title="Sunucular"
        description="Aktif 128-tick topluluk sunucularına tek tıkla bağlan."
      />
      <Container className="py-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {MOCK_SERVERS.map((server) => (
            <ServerCard key={server.id} server={server} />
          ))}
        </div>
      </Container>
    </>
  );
}
