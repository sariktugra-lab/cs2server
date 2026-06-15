"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Play, Users } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/common/logo";
import { NAV } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/store";
import { useLiveStats } from "@/hooks/use-live-stats";

export function MobileNav() {
  const pathname = usePathname();
  const { mobileNavOpen, setMobileNavOpen } = useUiStore();
  const { players } = useLiveStats();
  const [openGroup, setOpenGroup] = useState<string | null>("game");

  return (
    <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Menüyü aç">
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="flex w-[88%] max-w-sm flex-col gap-0 glass-strong border-border p-0">
        <SheetHeader className="border-b border-border/60 p-4">
          <SheetTitle asChild>
            <Logo />
          </SheetTitle>
        </SheetHeader>

        {/* Live pill */}
        <div className="flex items-center gap-2 px-4 py-3">
          <span className="glass inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-success" />
            </span>
            <Users className="size-3.5 text-muted-foreground" />
            <span className="font-mono font-bold tabular-nums">{players.toLocaleString("tr-TR")}</span>
            çevrimiçi
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 pb-3">
          {NAV.map((entry) => {
            if (entry.kind === "link") {
              const active = pathname === entry.href;
              const Icon = entry.icon;
              return (
                <SheetClose asChild key={entry.href}>
                  <Link
                    href={entry.href}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium",
                      active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-background/40 hover:text-foreground",
                    )}
                  >
                    <Icon className="size-4.5" />
                    {entry.title}
                  </Link>
                </SheetClose>
              );
            }
            const expanded = openGroup === entry.id;
            return (
              <div key={entry.id}>
                <button
                  onClick={() => setOpenGroup(expanded ? null : entry.id)}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-foreground"
                >
                  {entry.title}
                  <ChevronDown className={cn("size-4 text-muted-foreground transition-transform", expanded && "rotate-180")} />
                </button>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="ml-3 space-y-0.5 border-l border-border/60 py-1 pl-2">
                        {entry.items.map((item) => {
                          const Icon = item.icon;
                          const active = pathname === item.href;
                          return (
                            <SheetClose asChild key={item.title}>
                              <Link
                                href={item.href}
                                className={cn(
                                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm",
                                  active ? "text-primary" : "text-muted-foreground hover:text-foreground",
                                )}
                              >
                                <Icon className="size-4" />
                                {item.title}
                                {item.badge && (
                                  <span className="ml-auto rounded-full bg-success/15 px-1.5 text-[9px] font-bold uppercase text-success">
                                    {item.badge}
                                  </span>
                                )}
                              </Link>
                            </SheetClose>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="space-y-2 border-t border-border/60 p-4">
          <SheetClose asChild>
            <Button asChild className="w-full gap-2">
              <Link href="/servers">
                <Play className="size-4 fill-current" /> Sunucuya Katıl
              </Link>
            </Button>
          </SheetClose>
          <div className="grid grid-cols-2 gap-2">
            <SheetClose asChild>
              <Button asChild variant="outline"><Link href="/login">Giriş Yap</Link></Button>
            </SheetClose>
            <SheetClose asChild>
              <Button asChild variant="outline"><Link href="/register">Kayıt Ol</Link></Button>
            </SheetClose>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
