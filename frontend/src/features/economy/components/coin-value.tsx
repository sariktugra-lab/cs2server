import { Coins } from "lucide-react";
import { cn } from "@/lib/utils";

export const formatCoins = (n: number) => Math.round(n).toLocaleString("tr-TR");

interface CoinValueProps {
  value: number;
  className?: string;
  iconClassName?: string;
  showSign?: boolean;
}

/** Consistent coin amount with icon. `showSign` colours +/- amounts. */
export function CoinValue({
  value,
  className,
  iconClassName,
  showSign,
}: CoinValueProps) {
  const sign = showSign ? (value > 0 ? "+" : value < 0 ? "-" : "") : "";
  return (
    <span className={cn("inline-flex items-center gap-1 font-mono tabular-nums", className)}>
      <Coins className={cn("size-[1em] text-amber-400", iconClassName)} />
      {sign}
      {formatCoins(Math.abs(value))}
    </span>
  );
}
