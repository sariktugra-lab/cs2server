"use client";

import type { ComponentType } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useMounted } from "@/hooks/use-mounted";
import { useAdminStore } from "../admin.store";
import { hasPermission } from "../rbac";
import { getModule } from "../registry";
import { AccessDenied } from "./access-denied";
import { ModuleScreen } from "./module-screen";
import { Analytics } from "./analytics";
import { UserManagement } from "./user-management";
import { ModerationCenter } from "./moderation-center";
import { AiCenter } from "./ai-center";
import { LogCenter } from "./log-center";

/** Bespoke screens. Modules not listed fall back to the generic ModuleScreen. */
const CUSTOM: Record<string, ComponentType> = {
  analytics: Analytics,
  users: UserManagement,
  moderation: ModerationCenter,
  ai: AiCenter,
  logs: LogCenter,
};

export function ModuleRouter({ moduleId }: { moduleId: string }) {
  const mounted = useMounted();
  const role = useAdminStore((s) => s.role);
  const module = getModule(moduleId);

  if (!module) {
    return (
      <div className="grid min-h-[50vh] place-items-center text-center">
        <div>
          <p className="text-lg font-semibold">Modül bulunamadı</p>
          <Button asChild variant="outline" className="mt-4">
            <Link href="/admin">Dashboard&apos;a dön</Link>
          </Button>
        </div>
      </div>
    );
  }

  // Avoid SSR/CSR flash while the persisted role rehydrates.
  if (!mounted) return <div className="glass-card h-64 animate-pulse rounded-2xl" />;

  if (!hasPermission(role, module.permission)) {
    return <AccessDenied moduleTitle={module.title} />;
  }

  const Custom = CUSTOM[module.id];
  return Custom ? <Custom /> : <ModuleScreen module={module} />;
}
