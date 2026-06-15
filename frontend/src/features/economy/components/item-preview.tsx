import { cn } from "@/lib/utils";
import { CATEGORY_META, RARITY_META } from "../constants";
import type { StoreItem } from "../types";

/**
 * Visual preview for a store item. Gradient items render a glowing panel with
 * the category glyph; colour items (nick/chat) render a tinted sample swatch.
 */
export function ItemPreview({
  item,
  className,
}: {
  item: StoreItem;
  className?: string;
}) {
  const cat = CATEGORY_META[item.category];
  const rarity = RARITY_META[item.rarity];
  const Icon = cat.icon;

  if (item.previewType === "color") {
    return (
      <div
        className={cn(
          "relative grid place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-background to-secondary ring-1",
          rarity.ring,
          className,
        )}
      >
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative flex flex-col items-center gap-2">
          <span
            className="text-lg font-black"
            style={{ color: item.preview }}
          >
            Oyuncu
          </span>
          <span
            className="h-1.5 w-16 rounded-full"
            style={{ background: item.preview }}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative grid place-items-center overflow-hidden rounded-xl bg-gradient-to-br ring-1",
        item.preview,
        rarity.ring,
        rarity.glow,
        className,
      )}
    >
      <div className="absolute inset-0 bg-grid opacity-25" />
      <Icon className="relative size-10 text-white/90 drop-shadow" />
    </div>
  );
}
