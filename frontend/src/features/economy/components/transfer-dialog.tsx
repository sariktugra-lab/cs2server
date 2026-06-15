"use client";

import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Send } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useEconomyStore } from "../economy.store";
import { TRANSFER_FEE_PCT } from "../constants";
import { CoinValue, formatCoins } from "./coin-value";

export function TransferDialog({ trigger }: { trigger?: ReactNode }) {
  const balance = useEconomyStore((s) => s.wallet.balance);
  const transfer = useEconomyStore((s) => s.transfer);

  const [open, setOpen] = useState(false);
  const [user, setUser] = useState("");
  const [amount, setAmount] = useState("");

  const numeric = Number(amount) || 0;
  const fee = Math.ceil((numeric * TRANSFER_FEE_PCT) / 100);
  const total = numeric + fee;

  const submit = () => {
    const res = transfer(user, numeric);
    if (res.ok) {
      toast.success(res.message);
      setUser("");
      setAmount("");
      setOpen(false);
    } else {
      toast.error(res.message);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button variant="outline" className="gap-2">
            <Send className="size-4" />
            Transfer
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="glass-strong">
        <DialogHeader>
          <DialogTitle>Coin Transferi</DialogTitle>
          <DialogDescription>
            Başka bir oyuncuya coin gönder. %{TRANSFER_FEE_PCT} komisyon uygulanır.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">
              Alıcı kullanıcı adı
            </label>
            <Input
              value={user}
              onChange={(e) => setUser(e.target.value)}
              placeholder="ör. AWP_Sultan"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">
              Miktar
            </label>
            <Input
              type="number"
              min={1}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
            />
          </div>

          <div className="space-y-1 rounded-lg bg-background/40 p-3 text-sm ring-1 ring-border">
            <Row label="Miktar" value={<CoinValue value={numeric} />} />
            <Row label={`Komisyon (%${TRANSFER_FEE_PCT})`} value={<CoinValue value={fee} />} />
            <div className="my-1 border-t border-border" />
            <Row
              label="Toplam"
              value={<CoinValue value={total} className="font-bold" />}
              strong
            />
            <Row
              label="İşlem sonrası bakiye"
              value={
                <span className={total > balance ? "text-destructive" : "text-muted-foreground"}>
                  {formatCoins(balance - total)}
                </span>
              }
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            onClick={submit}
            disabled={numeric <= 0 || !user.trim() || total > balance}
            className="gap-2"
          >
            <Send className="size-4" />
            Gönder
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Row({
  label,
  value,
  strong,
}: {
  label: string;
  value: ReactNode;
  strong?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className={strong ? "font-medium" : "text-muted-foreground"}>
        {label}
      </span>
      {value}
    </div>
  );
}
