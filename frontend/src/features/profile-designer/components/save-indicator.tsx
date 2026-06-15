"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDesignerStore } from "../designer.store";
import type { SaveStatus } from "../types";

/** Watches the design config and reflects the localStorage auto-save lifecycle. */
export function useSaveStatus(): SaveStatus {
  const signature = useDesignerStore((s) =>
    JSON.stringify([
      s.bannerId,
      s.backgroundId,
      s.frameId,
      s.accentId,
      s.fontId,
      s.slogan,
      s.sectionOrder,
      s.badgeOrder,
      s.showcaseAchievements,
      s.showcaseCollection,
      s.favoriteWeapons,
      s.favoriteMaps,
    ]),
  );
  const [status, setStatus] = useState<SaveStatus>("saved");
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setStatus("saving");
    const t = setTimeout(() => setStatus("saved"), 650);
    return () => clearTimeout(t);
  }, [signature]);

  return status;
}

export function SaveIndicator() {
  const status = useSaveStatus();
  const saving = status === "saving";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full glass px-3 py-1.5 text-xs font-medium transition-colors",
        saving ? "text-amber-400" : "text-success",
      )}
    >
      {saving ? (
        <Loader2 className="size-3.5 animate-spin" />
      ) : (
        <Check className="size-3.5" />
      )}
      {saving ? "Kaydediliyor…" : "Otomatik kaydedildi"}
    </span>
  );
}
