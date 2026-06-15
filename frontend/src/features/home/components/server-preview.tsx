import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/common/section";
import { Button } from "@/components/ui/button";
import { ServerCard, MOCK_SERVERS } from "@/features/servers";

export function ServerPreview() {
  return (
    <Section>
      <div className="mb-12 flex flex-col items-center gap-6">
        <SectionHeading
          eyebrow="Canlı Sunucular"
          title="Şimdi oyna"
          description="Aktif topluluk sunucularına tek tıkla bağlan."
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {MOCK_SERVERS.map((server) => (
          <ServerCard key={server.id} server={server} />
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <Button asChild variant="outline" size="lg" className="group">
          <Link href="/servers">
            Tüm Sunucular
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>
    </Section>
  );
}
