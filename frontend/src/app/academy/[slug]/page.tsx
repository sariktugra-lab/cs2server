import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { ContentDetail, SEED_CONTENT } from "@/features/academy";

export function generateStaticParams() {
  return SEED_CONTENT.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const content = SEED_CONTENT.find((c) => c.slug === slug);
  return buildMetadata({
    title: content?.title ?? "İçerik",
    path: `/academy/${slug}`,
    description: content?.excerpt,
  });
}

export default async function AcademyContentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ContentDetail slug={slug} />;
}
