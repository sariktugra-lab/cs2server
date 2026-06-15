"use client";

import type { ReactNode } from "react";
import { Crosshair, Heart, Map } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PlayerProfile } from "../types";

export function Favorites({ profile }: { profile: PlayerProfile }) {
  return (
    <div className="glass-card flex flex-col gap-4 p-5">
      <div className="flex items-center gap-2">
        <Heart className="size-4 text-rose-400" />
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Favoriler
        </h3>
      </div>

      <FavoriteGroup
        icon={<Map className="size-3.5" />}
        title="Haritalar"
        items={profile.favorites.maps}
        mono
      />
      <FavoriteGroup
        icon={<Crosshair className="size-3.5" />}
        title="Silahlar"
        items={profile.favorites.weapons}
      />
    </div>
  );
}

function FavoriteGroup({
  icon,
  title,
  items,
  mono,
}: {
  icon: ReactNode;
  title: string;
  items: string[];
  mono?: boolean;
}) {
  return (
    <div>
      <p className="mb-2 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
        {icon}
        {title}
      </p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className={cn(
              "rounded-lg bg-background/50 px-2.5 py-1 text-xs ring-1 ring-border",
              mono && "font-mono",
            )}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
