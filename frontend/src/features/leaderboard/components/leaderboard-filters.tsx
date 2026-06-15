"use client";

import { Radio, Search, SlidersHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { REGIONS, REGION_LABELS } from "../constants";

interface LeaderboardFiltersProps {
  search: string;
  onSearch: (v: string) => void;
  region: string;
  onRegion: (v: string) => void;
  realtime: boolean;
  onRealtime: (v: boolean) => void;
}

export function LeaderboardFilters({
  search,
  onSearch,
  region,
  onRegion,
  realtime,
  onRealtime,
}: LeaderboardFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      {/* Search */}
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Oyuncu veya klan ara..."
          className="h-10 pl-9"
          aria-label="Sıralamada ara"
        />
      </div>

      {/* Region filter */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="h-10 justify-between gap-2 sm:w-48">
            <span className="inline-flex items-center gap-2">
              <SlidersHorizontal className="size-4" />
              {REGION_LABELS[region]}
            </span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52">
          <DropdownMenuLabel>Bölge Filtresi</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuRadioGroup value={region} onValueChange={onRegion}>
            {REGIONS.map((r) => (
              <DropdownMenuRadioItem key={r} value={r}>
                {REGION_LABELS[r]}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Realtime toggle */}
      <Button
        variant={realtime ? "default" : "outline"}
        onClick={() => onRealtime(!realtime)}
        className={cn("h-10 gap-2", realtime && "shadow-glow")}
        aria-pressed={realtime}
      >
        {realtime ? (
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-current opacity-60" />
            <span className="relative inline-flex size-2.5 rounded-full bg-current" />
          </span>
        ) : (
          <Radio className="size-4" />
        )}
        {realtime ? "Canlı" : "Duraklatıldı"}
      </Button>
    </div>
  );
}
