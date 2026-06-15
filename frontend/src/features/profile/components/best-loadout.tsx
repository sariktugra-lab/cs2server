"use client";

import { Crosshair, Map } from "lucide-react";
import type { PlayerProfile } from "../types";

export function BestLoadout({ profile }: { profile: PlayerProfile }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="glass-card glass-hover flex items-center gap-4 p-5">
        <span className="grid size-12 place-items-center rounded-xl bg-rose-500/12 text-rose-400 ring-1 ring-rose-500/25">
          <Crosshair className="size-6" />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            En İyi Silah
          </p>
          <p className="truncate text-lg font-bold">{profile.bestWeapon.name}</p>
          <p className="font-mono text-xs text-muted-foreground">
            {profile.bestWeapon.kills.toLocaleString("tr-TR")} kill
          </p>
        </div>
      </div>

      <div className="glass-card glass-hover flex items-center gap-4 p-5">
        <span className="grid size-12 place-items-center rounded-xl bg-sky-500/12 text-sky-400 ring-1 ring-sky-500/25">
          <Map className="size-6" />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            En İyi Harita
          </p>
          <p className="truncate font-mono text-lg font-bold">
            {profile.bestMap.name}
          </p>
          <p className="text-xs text-muted-foreground">
            %{profile.bestMap.winRate} galibiyet
          </p>
        </div>
      </div>
    </div>
  );
}
