"use client";

import { Reorder } from "framer-motion";
import { GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDesignerStore } from "../designer.store";
import { BADGES, getSection } from "../presets";
import type { SectionId } from "../types";
import { ControlSection } from "./control-primitives";

export function LayoutControls() {
  const sectionOrder = useDesignerStore((s) => s.sectionOrder);
  const setSectionOrder = useDesignerStore((s) => s.setSectionOrder);
  const badgeOrder = useDesignerStore((s) => s.badgeOrder);
  const setBadgeOrder = useDesignerStore((s) => s.setBadgeOrder);

  return (
    <div className="space-y-6">
      <ControlSection title="Profil Kart Düzeni" hint="Sürükle-bırak ile sırala">
        <Reorder.Group
          axis="y"
          values={sectionOrder}
          onReorder={(v) => setSectionOrder(v as SectionId[])}
          className="space-y-2"
        >
          {sectionOrder.map((id) => {
            const meta = getSection(id);
            const Icon = meta.icon;
            return (
              <Reorder.Item
                key={id}
                value={id}
                className="flex cursor-grab items-center gap-3 rounded-xl bg-background/40 p-3 ring-1 ring-border active:cursor-grabbing"
              >
                <GripVertical className="size-4 shrink-0 text-muted-foreground" />
                <Icon className="size-4 shrink-0 text-primary" />
                <span className="text-sm font-medium">{meta.label}</span>
              </Reorder.Item>
            );
          })}
        </Reorder.Group>
      </ControlSection>

      <ControlSection title="Rozet Dizilimi" hint="Sürükleyerek sırala">
        <Reorder.Group
          axis="x"
          values={badgeOrder}
          onReorder={setBadgeOrder}
          className="flex flex-wrap gap-2"
        >
          {badgeOrder.map((bid) => {
            const badge = BADGES.find((b) => b.id === bid);
            if (!badge) return null;
            const Icon = badge.icon;
            return (
              <Reorder.Item
                key={bid}
                value={bid}
                className={cn(
                  "grid size-11 cursor-grab place-items-center rounded-lg bg-background/50 ring-1 active:cursor-grabbing",
                  badge.tone,
                )}
                title={badge.name}
              >
                <Icon className="size-5" />
              </Reorder.Item>
            );
          })}
        </Reorder.Group>
      </ControlSection>
    </div>
  );
}
