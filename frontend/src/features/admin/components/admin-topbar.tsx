"use client";

import { usePathname } from "next/navigation";
import { Activity, Bell, Menu, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { DASHBOARD } from "../data";
import { getModule } from "../registry";
import { RoleSwitcher } from "./role-switcher";

export function AdminTopbar({ onMenu }: { onMenu: () => void }) {
  const pathname = usePathname();
  const moduleId = pathname === "/admin" ? "dashboard" : pathname.split("/")[2] ?? "dashboard";
  const mod = getModule(moduleId);
  const alerts = DASHBOARD.aiAlerts + DASHBOARD.modAlerts;
  const healthy = DASHBOARD.health.redis === "online" && DASHBOARD.health.db === "online";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border/60 bg-card/40 px-4 backdrop-blur-xl">
      <button
        onClick={onMenu}
        aria-label="Menü"
        className="grid size-9 place-items-center rounded-lg text-muted-foreground hover:bg-background/40 hover:text-foreground lg:hidden"
      >
        <Menu className="size-5" />
      </button>

      <div className="min-w-0">
        <h1 className="truncate text-base font-bold sm:text-lg">{mod?.title ?? "Dashboard"}</h1>
        <p className="hidden truncate text-[11px] text-muted-foreground sm:block">
          {mod?.description}
        </p>
      </div>

      {/* Global search */}
      <div className="relative ml-auto hidden max-w-xs flex-1 md:block">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Ara: kullanıcı, log, içerik..." className="h-9 pl-9" />
      </div>

      {/* System status */}
      <span
        className={cn(
          "ml-auto hidden items-center gap-1.5 rounded-full glass px-3 py-1.5 text-xs font-semibold sm:inline-flex md:ml-0",
          healthy ? "text-success" : "text-destructive",
        )}
      >
        <Activity className="size-3.5" />
        {healthy ? "Sistem Sağlıklı" : "Sorun Var"}
      </span>

      {/* Notifications */}
      <button className="relative grid size-9 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-background/40 hover:text-foreground">
        <Bell className="size-5" />
        {alerts > 0 && (
          <span className="absolute -right-0.5 -top-0.5 grid min-w-4 place-items-center rounded-full bg-destructive px-1 text-[10px] font-bold text-white">
            {alerts}
          </span>
        )}
      </button>

      <RoleSwitcher />
    </header>
  );
}
