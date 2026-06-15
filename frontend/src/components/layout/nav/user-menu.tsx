"use client";

import Link from "next/link";
import {
  Backpack,
  LogIn,
  LogOut,
  Settings,
  Target,
  User,
  UserPlus,
  Wallet,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const QUICK = [
  { title: "Profilim", href: "/profile", icon: User },
  { title: "Görevler", href: "/battle-pass", icon: Target },
  { title: "Envanter", href: "/store", icon: Backpack },
  { title: "Coin Cüzdanı", href: "/store", icon: Wallet },
];

export function UserMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          aria-label="Hesap menüsü"
          className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-primary/50 to-chart-2/40 text-xs font-bold text-white ring-1 ring-white/15 transition-shadow hover:shadow-[0_0_18px_-4px_var(--primary)]"
        >
          NN
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60 glass-strong">
        <div className="flex items-center gap-3 p-2">
          <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-primary/50 to-chart-2/40 text-sm font-bold text-white">
            NN
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">NoScope Ninja</p>
            <p className="truncate text-[11px] text-muted-foreground">Global Elite · Lv 87</p>
          </div>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="text-[10px] uppercase tracking-wider text-muted-foreground">
          Profil
        </DropdownMenuLabel>
        {QUICK.map((q) => {
          const Icon = q.icon;
          return (
            <DropdownMenuItem key={q.title} asChild>
              <Link href={q.href}>
                <Icon className="size-4" />
                {q.title}
              </Link>
            </DropdownMenuItem>
          );
        })}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/admin">
            <Settings className="size-4" />
            Control Center
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/login">
            <LogIn className="size-4" />
            Giriş Yap
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/register">
            <UserPlus className="size-4" />
            Kayıt Ol
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem className="text-muted-foreground">
          <LogOut className="size-4" />
          Çıkış
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
