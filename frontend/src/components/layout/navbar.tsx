"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV } from "@/config/navigation";
import { useScroll } from "@/hooks/use-scroll";
import { Logo } from "@/components/common/logo";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { Button } from "@/components/ui/button";
import { MobileNav } from "./mobile-nav";
import { DesktopNavMenu } from "./nav/desktop-nav-menu";
import { LiveStats } from "./nav/live-stats";
import { NavSearch } from "./nav/nav-search";
import { NotificationMenu } from "./nav/notification-menu";
import { UserMenu } from "./nav/user-menu";

export function Navbar() {
  const pathname = usePathname();
  const scrolled = useScroll(12);
  // Admin panelinde orta menü gizlenir; sadece logo + sağ küme (çevrimiçi,
  // sunucu, arama, bildirim, gece modu, profil) kalır. Nav linkleri admin
  // panelinin kendi menüsünden (sidebar) gelir.
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  return (
    <header className="sticky top-0 z-50 w-full px-3 sm:px-4">
      <motion.div
        initial={false}
        animate={{ marginTop: scrolled ? 8 : 14, height: scrolled ? 58 : 68 }}
        transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
        className={cn(
          "mx-auto flex max-w-7xl items-center gap-3 rounded-2xl border px-3 transition-[background,box-shadow,border-color] duration-300 sm:px-4",
          scrolled
            ? "glass-strong border-border/70 shadow-2xl shadow-black/40"
            : "glass border-border/40 shadow-xl shadow-black/20",
        )}
      >
        {/* Left */}
        <div className="flex items-center gap-1.5">
          {!isAdmin && <MobileNav />}
          <Logo />
        </div>

        {/* Center — desktop nav (admin panelinde gizli) */}
        {!isAdmin && (
          <nav className="mx-auto hidden items-center gap-0.5 lg:flex">
            {NAV.map((entry) =>
              entry.kind === "link" ? (
                <Link
                  key={entry.href}
                  href={entry.href}
                  className={cn(
                    "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    pathname === entry.href ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {entry.title}
                  <span
                    className={cn(
                      "absolute inset-x-3 -bottom-px h-px origin-center bg-gradient-to-r from-transparent via-primary to-transparent transition-transform duration-300",
                      pathname === entry.href ? "scale-x-100 shadow-[0_0_8px_var(--primary)]" : "scale-x-0",
                    )}
                  />
                </Link>
              ) : (
                <DesktopNavMenu key={entry.id} entry={entry} />
              ),
            )}
          </nav>
        )}

        {/* Right cluster */}
        <div className="ml-auto flex items-center gap-1.5 lg:ml-0">
          <LiveStats className="hidden lg:flex" />
          <div className="hidden md:block">
            <NavSearch />
          </div>
          <div className="hidden sm:block">
            <NotificationMenu />
          </div>
          <ThemeToggle />
          <UserMenu />
          {!isAdmin && (
            <Button
              asChild
              size="sm"
              className="ml-1 hidden h-9 gap-1.5 px-4 shadow-glow sm:inline-flex"
            >
              <Link href="/servers">
                <Play className="size-4 fill-current" />
                <span className="hidden md:inline">Sunucuya Katıl</span>
                <span className="md:hidden">Katıl</span>
              </Link>
            </Button>
          )}
        </div>
      </motion.div>
    </header>
  );
}
