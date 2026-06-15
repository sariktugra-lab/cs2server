"use client";

import Link from "next/link";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getRole } from "../rbac";
import { useAdminStore } from "../admin.store";

export function AccessDenied({ moduleTitle }: { moduleTitle: string }) {
  const role = useAdminStore((s) => s.role);
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <div className="glass-card max-w-md p-8 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-destructive/10 text-destructive ring-1 ring-destructive/20">
          <Lock className="size-7" />
        </span>
        <h2 className="mt-4 text-xl font-bold">Erişim Yetkisi Yok</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          <span className="font-semibold">{getRole(role).label}</span> rolü{" "}
          <span className="font-semibold">{moduleTitle}</span> modülüne erişemez.
          Doğru rolü seç veya yöneticinden yetki iste.
        </p>
        <Button asChild className="mt-6">
          <Link href="/admin">Dashboard&apos;a dön</Link>
        </Button>
      </div>
    </div>
  );
}
