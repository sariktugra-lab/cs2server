"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ChevronDown, LayoutGrid, Search } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { CATEGORIES, CONTENT_TYPES, LEVELS } from "../constants";
import type { CategoryId, ContentType, Level } from "../types";

export interface FilterState {
  search: string;
  type: ContentType | "all";
  category: CategoryId | "all";
  level: Level | "all";
}

interface ContentFiltersProps {
  value: FilterState;
  onChange: (patch: Partial<FilterState>) => void;
}

export function ContentFilters({ value, onChange }: ContentFiltersProps) {
  const catLabel =
    value.category === "all"
      ? "Harita"
      : CATEGORIES.find((c) => c.id === value.category)?.label;
  const lvlLabel =
    value.level === "all" ? "Seviye" : LEVELS.find((l) => l.id === value.level)?.label;

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={value.search}
            onChange={(e) => onChange({ search: e.target.value })}
            placeholder="Rehber, video, harita ara..."
            className="h-10 pl-9"
          />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="h-10 justify-between gap-1.5 sm:w-36">
              {catLabel}
              <ChevronDown className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuRadioGroup
              value={value.category}
              onValueChange={(v) => onChange({ category: v as CategoryId | "all" })}
            >
              <DropdownMenuRadioItem value="all">Tüm Haritalar</DropdownMenuRadioItem>
              {CATEGORIES.map((c) => (
                <DropdownMenuRadioItem key={c.id} value={c.id}>
                  {c.label}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="h-10 justify-between gap-1.5 sm:w-32">
              {lvlLabel}
              <ChevronDown className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuRadioGroup
              value={value.level}
              onValueChange={(v) => onChange({ level: v as Level | "all" })}
            >
              <DropdownMenuRadioItem value="all">Tüm Seviyeler</DropdownMenuRadioItem>
              {LEVELS.map((l) => (
                <DropdownMenuRadioItem key={l.id} value={l.id}>
                  {l.label}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Type pills */}
      <div className="-mx-1 overflow-x-auto pb-1">
        <div className="flex min-w-max gap-2 px-1">
          <TypePill
            active={value.type === "all"}
            onClick={() => onChange({ type: "all" })}
            icon={<LayoutGrid className="size-4" />}
            label="Tümü"
          />
          {CONTENT_TYPES.map((t) => {
            const Icon = t.icon;
            return (
              <TypePill
                key={t.id}
                active={value.type === t.id}
                onClick={() => onChange({ type: t.id })}
                icon={<Icon className={cn("size-4", value.type === t.id && t.accent)} />}
                label={t.label}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

function TypePill({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "relative inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors",
        active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
      )}
    >
      {active && (
        <motion.span
          layoutId="academy-type-pill"
          className="absolute inset-0 rounded-xl bg-primary/15 ring-1 ring-primary/30"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
      <span className="relative">{icon}</span>
      <span className="relative whitespace-nowrap">{label}</span>
    </button>
  );
}
