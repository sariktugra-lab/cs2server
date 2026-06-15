import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { AdminShell } from "@/features/admin";

export const metadata: Metadata = buildMetadata({
  title: "Control Center",
  path: "/admin",
  description: "Gaming Control Center — platform yönetim paneli.",
  noIndex: true,
});

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminShell>{children}</AdminShell>;
}
