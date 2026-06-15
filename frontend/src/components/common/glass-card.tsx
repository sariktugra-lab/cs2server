import * as React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  as?: React.ElementType;
}

/**
 * Core glassmorphism surface. Reused everywhere a frosted panel is needed.
 * `interactive` adds the hover lift/glow treatment.
 */
export function GlassCard({
  className,
  interactive = false,
  as: Comp = "div",
  ...props
}: GlassCardProps) {
  return (
    <Comp
      className={cn(
        "glass-card p-5",
        interactive && "glass-hover cursor-pointer",
        className,
      )}
      {...props}
    />
  );
}
