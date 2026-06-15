"use client";

import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/api/query-keys";
import { serversApi } from "../servers.api";
import type { ServerFilters } from "../types";

/** Fetches the paginated server list for the given filters. */
export function useServers(filters?: ServerFilters) {
  return useQuery({
    queryKey: queryKeys.servers.list(filters),
    queryFn: () => serversApi.list(filters),
  });
}

export function useServer(id: string) {
  return useQuery({
    queryKey: queryKeys.servers.detail(id),
    queryFn: () => serversApi.detail(id),
    enabled: !!id,
  });
}
