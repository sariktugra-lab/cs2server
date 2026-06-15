"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavEntry } from "@/config/navigation";
import { FeaturedCard } from "./featured-card";

type MenuEntry = Extract<NavEntry, { kind: "menu" }>;

export function DesktopNavMenu({ entry }: { entry: MenuEntry }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  const groupActive = entry.items.some(
    (i) => pathname === i.href || pathname.startsWith(`${i.href}/`),
  );

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={scheduleClose}
    >
      <button
        className={cn(
          "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
          open || groupActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
        )}
        aria-expanded={open}
      >
        {entry.title}
        <ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} />
        {/* neon underline */}
        <span
          className={cn(
            "absolute inset-x-3 -bottom-px h-px origin-center bg-gradient-to-r from-transparent via-primary to-transparent transition-transform duration-300",
            open || groupActive ? "scale-x-100 shadow-[0_0_8px_var(--primary)]" : "scale-x-0",
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.21, 0.47, 0.32, 0.98] }}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            className={cn(
              "absolute top-full z-50 mt-3 w-[34rem] max-w-[calc(100vw-2rem)]",
              entry.align === "right" ? "right-0" : "left-0",
            )}
          >
            <div className="glass-strong grid grid-cols-[1fr_15rem] gap-3 rounded-2xl border border-border/60 p-3 shadow-2xl shadow-black/40">
              {/* Items */}
              <ul className="grid content-start gap-1">
                {entry.items.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <li key={item.title}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "group/item flex items-start gap-3 rounded-xl p-2.5 transition-colors",
                          active ? "bg-primary/10" : "hover:bg-background/50",
                        )}
                      >
                        <span
                          className={cn(
                            "grid size-9 shrink-0 place-items-center rounded-lg ring-1 transition-colors",
                            active
                              ? "bg-primary/15 text-primary ring-primary/25"
                              : "bg-background/50 text-muted-foreground ring-border group-hover/item:text-foreground",
                          )}
                        >
                          <Icon className="size-4.5" />
                        </span>
                        <span className="min-w-0">
                          <span className="flex items-center gap-1.5 text-sm font-semibold">
                            {item.title}
                            {item.badge && (
                              <span className="relative flex size-1.5">
                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-75" />
                                <span className="relative inline-flex size-1.5 rounded-full bg-success" />
                              </span>
                            )}
                          </span>
                          <span className="line-clamp-1 text-[11px] text-muted-foreground">
                            {item.description}
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {/* Featured */}
              <FeaturedCard card={entry.featured} onNavigate={() => setOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
