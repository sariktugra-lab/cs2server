import { ModuleRouter, MODULES } from "@/features/admin";

export function generateStaticParams() {
  return MODULES.filter((m) => m.id !== "dashboard").map((m) => ({ module: m.id }));
}

export default async function AdminModulePage({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module } = await params;
  return <ModuleRouter moduleId={module} />;
}
