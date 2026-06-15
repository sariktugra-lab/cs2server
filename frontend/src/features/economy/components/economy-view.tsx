"use client";

import { useState, type ReactNode } from "react";
import {
  History,
  Package,
  Shield,
  Store,
  Wallet as WalletIcon,
} from "lucide-react";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { useEconomyStore } from "../economy.store";
import { useWalletSync } from "../hooks/use-wallet-sync";
import { CoinValue } from "./coin-value";
import { WalletCard } from "./wallet-card";
import { TransactionHistory } from "./transaction-history";
import { StoreGrid } from "./store-grid";
import { InventoryPanel } from "./inventory-panel";
import { PurchaseHistory } from "./purchase-history";
import { AdminPanel } from "./admin-panel";

export function EconomyView() {
  const balance = useEconomyStore((s) => s.wallet.balance);
  const isAdmin = useEconomyStore((s) => s.isAdmin);
  const toggleAdmin = useEconomyStore((s) => s.toggleAdmin);
  const [tab, setTab] = useState("store");

  // Pull the real wallet + transactions from the backend when signed in.
  const { isSynced } = useWalletSync();

  return (
    <Container className="py-10 sm:py-12">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary ring-1 ring-primary/20">
            <Store className="size-3.5" />
            Ekonomi
          </span>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Coin <span className="text-gradient">Mağazası</span>
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="glass-card flex items-center gap-2 px-4 py-2.5">
            <CoinValue value={balance} className="text-lg font-black" iconClassName="size-5" />
            {isSynced && (
              <span
                title="Bakiye sunucuyla senkron"
                className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-success ring-1 ring-success/20"
              >
                <span className="size-1.5 rounded-full bg-success" />
                Canlı
              </span>
            )}
          </div>
          <Button
            variant={isAdmin ? "default" : "outline"}
            onClick={() => {
              const willEnable = !isAdmin;
              toggleAdmin();
              setTab(willEnable ? "admin" : "store");
            }}
            className={cn("gap-2", isAdmin && "shadow-glow")}
          >
            <Shield className="size-4" />
            {isAdmin ? "Admin Açık" : "Admin Modu"}
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={tab} onValueChange={setTab} className="mt-8">
        <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 bg-transparent p-0">
          <TabTrigger value="store" icon={<Store className="size-4" />} label="Mağaza" />
          <TabTrigger value="wallet" icon={<WalletIcon className="size-4" />} label="Cüzdan" />
          <TabTrigger value="inventory" icon={<Package className="size-4" />} label="Envanter" />
          <TabTrigger value="history" icon={<History className="size-4" />} label="Geçmiş" />
          {isAdmin && (
            <TabTrigger value="admin" icon={<Shield className="size-4" />} label="Admin" />
          )}
        </TabsList>

        <TabsContent value="store" className="mt-6">
          <StoreGrid />
        </TabsContent>

        <TabsContent value="wallet" className="mt-6">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,380px)_1fr]">
            <div className="space-y-5">
              <WalletCard />
            </div>
            <TransactionHistory />
          </div>
        </TabsContent>

        <TabsContent value="inventory" className="mt-6">
          <InventoryPanel />
        </TabsContent>

        <TabsContent value="history" className="mt-6">
          <PurchaseHistory />
        </TabsContent>

        {isAdmin && (
          <TabsContent value="admin" className="mt-6">
            <AdminPanel />
          </TabsContent>
        )}
      </Tabs>
    </Container>
  );
}

function TabTrigger({
  value,
  icon,
  label,
}: {
  value: string;
  icon: ReactNode;
  label: string;
}) {
  return (
    <TabsTrigger
      value={value}
      className="flex-none gap-2 rounded-xl border border-transparent px-4 py-2 data-[state=active]:border-primary/30 data-[state=active]:bg-primary/10"
    >
      {icon}
      {label}
    </TabsTrigger>
  );
}
