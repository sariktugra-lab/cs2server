"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/api/query-keys";
import { getAccessToken } from "@/lib/api/axios";
import { economyApi, mapTransaction, mapWallet } from "../economy.api";
import { useEconomyStore } from "../economy.store";

/**
 * Hydrates the economy store's wallet + transactions from the backend when the
 * user is authenticated. All store consumers (wallet card, transaction history,
 * header balance) then reflect real data automatically. Falls back to the local
 * mock when logged out or the API is unreachable.
 */
export function useWalletSync() {
  const authed = typeof window !== "undefined" && !!getAccessToken();

  const wallet = useQuery({
    queryKey: queryKeys.economy.wallet(),
    queryFn: economyApi.wallet,
    enabled: authed,
    staleTime: 30_000,
  });

  const transactions = useQuery({
    queryKey: queryKeys.economy.transactions({ limit: 50 }),
    queryFn: () => economyApi.transactions({ limit: 50 }),
    enabled: authed,
    staleTime: 30_000,
  });

  useEffect(() => {
    if (wallet.data) {
      useEconomyStore.setState({ wallet: mapWallet(wallet.data) });
    }
  }, [wallet.data]);

  useEffect(() => {
    if (transactions.data) {
      useEconomyStore.setState({
        transactions: transactions.data.items.map(mapTransaction),
      });
    }
  }, [transactions.data]);

  return {
    isAuthenticated: authed,
    isSynced: authed && wallet.isSuccess,
    isLoading: authed && (wallet.isLoading || transactions.isLoading),
    isError: authed && (wallet.isError || transactions.isError),
  };
}
