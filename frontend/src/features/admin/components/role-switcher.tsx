"use client";

import { ChevronsUpDown, ShieldCheck } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useAdminStore } from "../admin.store";
import { getRole, ROLES, type RoleId } from "../rbac";

export function RoleSwitcher() {
  const role = useAdminStore((s) => s.role);
  const setRole = useAdminStore((s) => s.setRole);
  const meta = getRole(role);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="glass flex items-center gap-2.5 rounded-xl px-3 py-2 text-left transition-colors hover:bg-background/40">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/15 ring-1 ring-primary/25">
            <ShieldCheck className={cn("size-4", meta.accent)} />
          </span>
          <span className="hidden min-w-0 sm:block">
            <span className={cn("block truncate text-xs font-bold", meta.accent)}>
              {meta.label}
            </span>
            <span className="block text-[10px] text-muted-foreground">Aktif rol</span>
          </span>
          <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel>Rol Önizleme (RBAC)</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={role} onValueChange={(v) => setRole(v as RoleId)}>
          {ROLES.map((r) => (
            <DropdownMenuRadioItem key={r.id} value={r.id} className="flex-col items-start gap-0.5 py-2">
              <span className={cn("text-sm font-semibold", r.accent)}>{r.label}</span>
              <span className="text-[11px] text-muted-foreground">{r.description}</span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
