import { Crosshair } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

interface LoadingScreenProps {
  fullscreen?: boolean;
  label?: string;
  className?: string;
}

/** Branded loading state. Used by route-level `loading.tsx` and Suspense. */
export function LoadingScreen({
  fullscreen = true,
  label = "Yükleniyor",
  className,
}: LoadingScreenProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "grid place-items-center",
        fullscreen ? "min-h-[100dvh]" : "min-h-[40vh] w-full",
        className,
      )}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative grid size-16 place-items-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
          <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-primary border-r-primary/40" />
          <Crosshair className="size-7 text-primary" strokeWidth={2.25} />
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="text-sm font-semibold text-gradient">
            {siteConfig.name}
          </span>
          <span className="text-xs text-muted-foreground">
            {label}
            <span className="ml-0.5 inline-flex animate-pulse">…</span>
          </span>
        </div>
      </div>
    </div>
  );
}
