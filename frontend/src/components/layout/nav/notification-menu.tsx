"use client";

import {
  Bell,
  Coins,
  ShieldAlert,
  Sparkles,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface Notif {
  id: string;
  icon: LucideIcon;
  tone: string;
  title: string;
  detail: string;
  time: string;
  unread?: boolean;
}

const NOTIFS: Notif[] = [
  { id: "n1", icon: Trophy, tone: "text-amber-400", title: "Turnuva başlıyor", detail: "Yaz Kupası 2026 — 1 saat içinde", time: "5dk", unread: true },
  { id: "n2", icon: Coins, tone: "text-emerald-400", title: "Günlük ödül hazır", detail: "+750 coin seni bekliyor", time: "1sa", unread: true },
  { id: "n3", icon: Sparkles, tone: "text-violet-400", title: "Battle Pass +1 seviye", detail: "Tier 65'e ulaştın", time: "3sa" },
  { id: "n4", icon: ShieldAlert, tone: "text-rose-400", title: "Yeni cihaz girişi", detail: "Windows 11 · İstanbul", time: "1g" },
];

export function NotificationMenu() {
  const unread = NOTIFS.filter((n) => n.unread).length;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          aria-label="Bildirimler"
          className="relative grid size-9 place-items-center rounded-xl text-muted-foreground transition-colors hover:bg-background/40 hover:text-foreground"
        >
          <Bell className="size-5" />
          {unread > 0 && (
            <span className="absolute right-1 top-1 grid min-w-4 place-items-center rounded-full bg-destructive px-1 text-[10px] font-bold text-white">
              {unread}
            </span>
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 glass-strong">
        <DropdownMenuLabel className="flex items-center justify-between">
          Bildirimler
          <span className="text-[11px] font-normal text-muted-foreground">{unread} okunmamış</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <ul className="max-h-80 overflow-y-auto">
          {NOTIFS.map((n) => {
            const Icon = n.icon;
            return (
              <li
                key={n.id}
                className={cn(
                  "flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-background/50",
                  n.unread && "bg-primary/5",
                )}
              >
                <span className={cn("grid size-8 shrink-0 place-items-center rounded-lg bg-background/50 ring-1 ring-border", n.tone)}>
                  <Icon className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{n.title}</p>
                  <p className="truncate text-[11px] text-muted-foreground">{n.detail}</p>
                </div>
                <span className="shrink-0 text-[10px] text-muted-foreground">{n.time}</span>
              </li>
            );
          })}
        </ul>
        <DropdownMenuSeparator />
        <button className="w-full rounded-lg py-2 text-center text-xs font-semibold text-primary hover:bg-primary/10">
          Tüm bildirimleri gör
        </button>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
