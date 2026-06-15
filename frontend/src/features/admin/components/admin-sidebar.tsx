"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Gamepad2, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAdminStore } from "../admin.store";
import { hasPermission } from "../rbac";
import { GROUP_ORDER, MODULES, type ModuleGroup } from "../registry";

export function AdminSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const role = useAdminStore((s) => s.role);
  const collapsed = useAdminStore((s) => s.collapsed);
  const toggle = useAdminStore((s) => s.toggleCollapsed);

  const permitted = MODULES.filter((m) => hasPermission(role, m.permission));
  const grouped = GROUP_ORDER.map((g) => ({
    group: g,
    items: permitted.filter((m) => m.group === g),
  })).filter((x) => x.items.length > 0);

  return (
    <aside
      className={cn(
        "flex h-full flex-col border-r border-border/60 bg-card/40 backdrop-blur-xl transition-[width]",
        collapsed ? "w-[68px]" : "w-64",
      )}
    >
      {/* Brand */}
      <div className="flex h-16 shrink-0 items-center gap-2.5 px-4">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary to-warning text-primary-foreground">
          <Gamepad2 className="size-5" />
        </span>
        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-sm font-black leading-tight">Control Center</p>
            <p className="text-[10px] text-muted-foreground">Apex Arena</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-4 overflow-y-auto px-2.5 py-2 [scrollbar-width:thin]">
        {grouped.map(({ group, items }) => (
          <Group key={group} label={group} collapsed={collapsed}>
            {items.map((m) => {
              const href = m.id === "dashboard" ? "/admin" : `/admin/${m.id}`;
              const active =
                m.id === "dashboard"
                  ? pathname === "/admin"
                  : pathname === href || pathname.startsWith(`${href}/`);
              const Icon = m.icon;
              return (
                <Link
                  key={m.id}
                  href={href}
                  onClick={onNavigate}
                  title={m.title}
                  className={cn(
                    "group/item flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-primary/15 text-foreground ring-1 ring-primary/25"
                      : "text-muted-foreground hover:bg-background/40 hover:text-foreground",
                    collapsed && "justify-center px-0",
                  )}
                >
                  <Icon className={cn("size-4 shrink-0", active && "text-primary")} />
                  {!collapsed && <span className="truncate">{m.title}</span>}
                </Link>
              );
            })}
          </Group>
        ))}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={toggle}
        className="hidden h-12 shrink-0 items-center gap-2 border-t border-border/60 px-4 text-xs text-muted-foreground transition-colors hover:text-foreground lg:flex"
      >
        {collapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
        {!collapsed && "Daralt"}
      </button>
    </aside>
  );
}

function Group({
  label,
  collapsed,
  children,
}: {
  label: ModuleGroup;
  collapsed: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      {!collapsed && (
        <p className="px-2.5 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/70">
          {label}
        </p>
      )}
      <div className="space-y-0.5">{children}</div>
    </div>
  );
}
