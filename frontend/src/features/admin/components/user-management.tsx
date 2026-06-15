"use client";

import { useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import {
  Ban,
  Coins,
  Crown,
  History,
  MicOff,
  MoreVertical,
  Pencil,
  Search,
  ShieldCheck,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ADMIN_USERS, type AdminUser, type UserStatus } from "../data";

const statusTone: Record<UserStatus, string> = {
  active: "bg-success/15 text-success",
  banned: "bg-destructive/15 text-destructive",
  muted: "bg-warning/15 text-warning",
};
const statusLabel: Record<UserStatus, string> = {
  active: "Aktif",
  banned: "Banlı",
  muted: "Susturulmuş",
};

const dateFmt = new Intl.DateTimeFormat("tr-TR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });

export function UserManagement() {
  const [users, setUsers] = useState<AdminUser[]>(ADMIN_USERS);
  const [search, setSearch] = useState("");
  const [detail, setDetail] = useState<AdminUser | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => `${u.username} ${u.email} ${u.country}`.toLowerCase().includes(q));
  }, [users, search]);

  const setStatus = (id: string, status: UserStatus, msg: string) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, status } : u)));
    toast.success(msg);
  };
  const toggleVip = (id: string) =>
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== id) return u;
        toast.success(u.vip ? "VIP kaldırıldı" : "VIP verildi");
        return { ...u, vip: !u.vip };
      }),
    );

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Kullanıcı / e-posta ara..." className="h-10 pl-9" />
        </div>
        <p className="text-xs text-muted-foreground">{filtered.length} kullanıcı</p>
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden p-0">
        <div className="hidden grid-cols-[1fr_5rem_7rem_4rem_6rem_8rem_3rem] gap-3 border-b border-border/60 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground lg:grid">
          <span>Kullanıcı</span><span>Rol</span><span>Durum</span><span>Lv</span><span>Coin</span><span>Son Giriş</span><span />
        </div>
        <ul className="divide-y divide-border/60">
          {filtered.map((u) => (
            <li key={u.id} className="grid grid-cols-[1fr_auto] items-center gap-3 px-4 py-3 lg:grid-cols-[1fr_5rem_7rem_4rem_6rem_8rem_3rem]">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-primary/40 to-chart-2/30 text-xs font-bold text-white">
                  {u.username.slice(0, 2).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <p className="flex items-center gap-1 truncate text-sm font-medium">
                    {u.username}
                    {u.vip && <Crown className="size-3 shrink-0 text-amber-400" />}
                  </p>
                  <p className="truncate text-[11px] text-muted-foreground">{u.email}</p>
                </div>
              </div>
              <Badge variant="secondary" className="hidden justify-center lg:flex">{u.role}</Badge>
              <span className={cn("hidden justify-center rounded-md px-2 py-0.5 text-center text-[11px] font-semibold lg:block", statusTone[u.status])}>
                {statusLabel[u.status]}
              </span>
              <span className="hidden font-mono text-sm lg:block">{u.level}</span>
              <span className="hidden font-mono text-xs text-muted-foreground lg:block">{u.coins.toLocaleString("tr-TR")}</span>
              <span className="hidden text-[11px] text-muted-foreground lg:block">{dateFmt.format(new Date(u.lastLogin))}</span>

              <UserActions
                user={u}
                onBan={() => setStatus(u.id, "banned", `${u.username} banlandı`)}
                onUnban={() => setStatus(u.id, "active", `${u.username} ban kaldırıldı`)}
                onMute={() => setStatus(u.id, "muted", `${u.username} susturuldu`)}
                onUnmute={() => setStatus(u.id, "active", `${u.username} susturma kaldırıldı`)}
                onVip={() => toggleVip(u.id)}
                onHistory={() => setDetail(u)}
              />
            </li>
          ))}
        </ul>
      </div>

      <UserDetailDialog user={detail} onClose={() => setDetail(null)} />
    </div>
  );
}

function UserActions({
  user,
  onBan,
  onUnban,
  onMute,
  onUnmute,
  onVip,
  onHistory,
}: {
  user: AdminUser;
  onBan: () => void;
  onUnban: () => void;
  onMute: () => void;
  onUnmute: () => void;
  onVip: () => void;
  onHistory: () => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label="İşlemler" className="ml-auto lg:ml-0">
          <MoreVertical className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel>{user.username}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {user.status === "banned" ? (
          <DropdownMenuItem onClick={onUnban}><ShieldCheck className="size-4 text-success" /> Banı Kaldır</DropdownMenuItem>
        ) : (
          <DropdownMenuItem onClick={onBan} className="text-destructive"><Ban className="size-4" /> Banla</DropdownMenuItem>
        )}
        {user.status === "muted" ? (
          <DropdownMenuItem onClick={onUnmute}><ShieldCheck className="size-4 text-success" /> Susturmayı Kaldır</DropdownMenuItem>
        ) : (
          <DropdownMenuItem onClick={onMute}><MicOff className="size-4" /> Sustur</DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => toast.success("+5.000 coin verildi")}><Coins className="size-4 text-amber-400" /> Coin Ekle</DropdownMenuItem>
        <DropdownMenuItem onClick={() => toast.success("-5.000 coin silindi")}><Coins className="size-4 text-rose-400" /> Coin Sil</DropdownMenuItem>
        <DropdownMenuItem onClick={() => toast.success("+1.000 XP verildi")}><Zap className="size-4 text-primary" /> XP Ekle</DropdownMenuItem>
        <DropdownMenuItem onClick={() => toast.success("Battle Pass seviyesi +1")}><Sparkles className="size-4 text-violet-400" /> BP Seviye +1</DropdownMenuItem>
        <DropdownMenuItem onClick={() => toast.success("Başarım verildi")}><Trophy className="size-4 text-amber-400" /> Achievement Ver</DropdownMenuItem>
        <DropdownMenuItem onClick={onVip}><Crown className="size-4 text-amber-400" /> {user.vip ? "VIP Al" : "VIP Ver"}</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => toast.info("Profil düzenleyici açılıyor (demo)")}><Pencil className="size-4" /> Profil Düzenle</DropdownMenuItem>
        <DropdownMenuItem onClick={onHistory}><History className="size-4" /> Geçmiş Görüntüle</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function UserDetailDialog({ user, onClose }: { user: AdminUser | null; onClose: () => void }) {
  if (!user) return null;
  const logins = Array.from({ length: 4 }, (_, i) => ({
    ts: user.lastLogin - i * 86_400_000,
    ip: `85.95.${10 + i}.${20 + i * 3}`,
    device: user.device,
  }));
  const txs = [
    { label: "Phoenix Kasası", amount: -900 },
    { label: "Günlük ödül", amount: 750 },
    { label: "AK-47 Redline satışı", amount: 2280 },
    { label: "VIP Gold", amount: -9000 },
  ];

  return (
    <Dialog open={!!user} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="glass-strong max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="grid size-9 place-items-center rounded-lg bg-gradient-to-br from-primary/40 to-chart-2/30 text-xs font-bold text-white">
              {user.username.slice(0, 2).toUpperCase()}
            </span>
            {user.username}
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="login">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="login">Giriş</TabsTrigger>
            <TabsTrigger value="device">Cihaz</TabsTrigger>
            <TabsTrigger value="tx">İşlem</TabsTrigger>
          </TabsList>

          <TabsContent value="login" className="mt-3 space-y-2">
            {logins.map((l, i) => (
              <Row key={i} left={l.ip} right={dateFmt.format(new Date(l.ts))} />
            ))}
          </TabsContent>
          <TabsContent value="device" className="mt-3 space-y-2">
            <Row left={user.device} right={`${user.country}`} />
            <Row left="Chrome 128" right="Masaüstü" />
            <Row left="CS2 Client" right="Steam" />
          </TabsContent>
          <TabsContent value="tx" className="mt-3 space-y-2">
            {txs.map((t, i) => (
              <Row
                key={i}
                left={t.label}
                right={
                  <span className={cn("font-mono font-bold", t.amount >= 0 ? "text-success" : "text-rose-400")}>
                    {t.amount >= 0 ? "+" : ""}{t.amount.toLocaleString("tr-TR")}
                  </span>
                }
              />
            ))}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

function Row({ left, right }: { left: ReactNode; right: ReactNode }) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-background/40 px-3 py-2 text-sm ring-1 ring-border">
      <span className="truncate">{left}</span>
      <span className="shrink-0 text-muted-foreground">{right}</span>
    </div>
  );
}
