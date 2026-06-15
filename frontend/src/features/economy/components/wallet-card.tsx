"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { ArrowDownToLine, ArrowUpFromLine, Gift, Lock, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";
import { useEconomyStore } from "../economy.store";
import { DAILY_REWARD, REWARD_COOLDOWN_MS } from "../constants";
import { CoinValue, formatCoins } from "./coin-value";
import { TransferDialog } from "./transfer-dialog";

export function WalletCard() {
  const wallet = useEconomyStore((s) => s.wallet);
  const lastReward = useEconomyStore((s) => s.lastRewardClaim);
  const claim = useEconomyStore((s) => s.claimDailyReward);
  const mounted = useMounted();

  const cooldownLeft =
    mounted && lastReward ? REWARD_COOLDOWN_MS - (Date.now() - lastReward) : 0;
  const claimable = !mounted || !lastReward || cooldownLeft <= 0;
  const hoursLeft = Math.ceil(cooldownLeft / (60 * 60 * 1000));

  const onClaim = () => {
    const res = claim();
    if (res.ok) toast.success(res.message);
    else toast.error(res.message);
  };

  return (
    <div className="glass-card relative overflow-hidden p-6 sm:p-7">
      <div className="pointer-events-none absolute -right-20 -top-20 size-60 rounded-full bg-amber-500/15 blur-[90px]" />
      <div className="relative">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Wallet className="size-4" />
          Coin Cüzdanı
        </div>

        <motion.div
          key={wallet.balance}
          initial={{ scale: 0.96, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="mt-2 flex items-end gap-2"
        >
          <CoinValue
            value={wallet.balance}
            className="text-4xl font-black sm:text-5xl"
            iconClassName="size-8"
          />
        </motion.div>

        <div className="mt-5 grid grid-cols-3 gap-3 text-sm">
          <Stat
            icon={<Lock className="size-3.5" />}
            label="Kilitli"
            value={formatCoins(wallet.locked)}
          />
          <Stat
            icon={<ArrowDownToLine className="size-3.5 text-success" />}
            label="Kazanılan"
            value={formatCoins(wallet.lifetimeEarned)}
          />
          <Stat
            icon={<ArrowUpFromLine className="size-3.5 text-rose-400" />}
            label="Harcanan"
            value={formatCoins(wallet.lifetimeSpent)}
          />
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button
            onClick={onClaim}
            disabled={!claimable}
            className={cn("flex-1 gap-2", claimable && "shadow-glow")}
          >
            <Gift className="size-4" />
            {claimable
              ? `Günlük Ödül (+${formatCoins(DAILY_REWARD)})`
              : `${hoursLeft} sa sonra`}
          </Button>
          <TransferDialog
            trigger={
              <Button variant="outline" className="flex-1 gap-2">
                <ArrowUpFromLine className="size-4" />
                Coin Transfer
              </Button>
            }
          />
        </div>
      </div>
    </div>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-background/40 p-3 ring-1 ring-border">
      <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-muted-foreground">
        {icon}
        {label}
      </span>
      <p className="mt-1 font-mono text-sm font-bold tabular-nums">{value}</p>
    </div>
  );
}
