import Link from "next/link";
import { Crosshair } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

interface LogoProps {
  className?: string;
  href?: string;
  showText?: boolean;
}

export function Logo({ className, href = "/", showText = true }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label={siteConfig.name}
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span className="relative grid size-9 place-items-center rounded-xl bg-primary/15 ring-1 ring-primary/30 transition-all group-hover:ring-primary/60 group-hover:shadow-[0_0_20px_-4px_var(--primary)]">
        <Crosshair className="size-5 text-primary" strokeWidth={2.25} />
      </span>
      {showText && (
        <span className="flex flex-col leading-none">
          <span className="text-base font-bold tracking-tight text-gradient">
            {siteConfig.name}
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            CS2 Arena
          </span>
        </span>
      )}
    </Link>
  );
}
