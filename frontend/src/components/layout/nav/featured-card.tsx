import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FeaturedCard as FeaturedCardType } from "@/config/navigation";

export function FeaturedCard({
  card,
  onNavigate,
}: {
  card: FeaturedCardType;
  onNavigate?: () => void;
}) {
  const Icon = card.icon;
  return (
    <Link
      href={card.href}
      onClick={onNavigate}
      className={cn(
        "group/feat relative flex h-full flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br p-4 ring-1 ring-white/10 transition-transform hover:-translate-y-0.5",
        card.gradient,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-25" />
      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="grid size-10 place-items-center rounded-xl bg-background/40 ring-1 ring-white/10 backdrop-blur">
            <Icon className="size-5 text-white" />
          </span>
          {card.badge && (
            <span className="rounded-full bg-background/50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">
              {card.badge}
            </span>
          )}
        </div>
        <h4 className="mt-3 font-bold text-white">{card.title}</h4>
        <p className="mt-1 text-xs text-white/80">{card.description}</p>
      </div>
      <span className="relative mt-4 inline-flex items-center gap-1 text-xs font-semibold text-white">
        {card.cta}
        <ArrowRight className="size-3.5 transition-transform group-hover/feat:translate-x-1" />
      </span>
    </Link>
  );
}
