"use client";

import { type ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function ControlSection({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-2.5">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {title}
        </h3>
        {hint && <span className="text-[11px] text-muted-foreground">{hint}</span>}
      </div>
      {children}
    </section>
  );
}

/** Square/preview swatch with selected ring + check. */
export function Swatch({
  selected,
  onClick,
  className,
  label,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  className?: string;
  label?: string;
  children?: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      className={cn(
        "relative grid h-12 place-items-center overflow-hidden rounded-lg ring-2 transition",
        selected ? "ring-primary" : "ring-transparent hover:ring-border",
        className,
      )}
    >
      {children}
      {selected && (
        <span className="absolute right-1 top-1 grid size-4 place-items-center rounded-full bg-primary text-primary-foreground">
          <Check className="size-2.5" />
        </span>
      )}
    </button>
  );
}

/** Toggleable text chip used for multi-selects (favorites / showcases). */
export function SelectChip({
  selected,
  onClick,
  children,
  className,
}: {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-lg px-2.5 py-1 text-xs font-medium ring-1 transition",
        selected
          ? "bg-primary/15 text-primary ring-primary/40"
          : "bg-background/40 text-muted-foreground ring-border hover:text-foreground",
        className,
      )}
    >
      {children}
    </button>
  );
}
