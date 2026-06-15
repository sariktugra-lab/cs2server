import { http } from "@/lib/api/axios";
import type { Paginated } from "@/types";
import type { GameServer, ServerFilters } from "./types";

/**
 * Data-access layer for the Servers feature. Only this module knows the
 * server endpoints — components/hooks depend on these functions, not on HTTP.
 */
export const serversApi = {
  list: (filters?: ServerFilters) =>
    http.get<Paginated<GameServer>>("/servers", filters),
  detail: (id: string) => http.get<GameServer>(`/servers/${id}`),
};

/** Demo data used until the backend is wired up. */
export const MOCK_SERVERS: GameServer[] = [
  {
    id: "1",
    name: "Apex • Mirage 24/7",
    map: "de_mirage",
    region: "EU-West",
    players: 18,
    maxPlayers: 20,
    status: "online",
    ip: "play.apex.gg:27015",
    gameMode: "Competitive",
  },
  {
    id: "2",
    name: "Apex • Retake Dust2",
    map: "de_dust2",
    region: "TR-Istanbul",
    players: 10,
    maxPlayers: 10,
    status: "full",
    ip: "tr.apex.gg:27016",
    gameMode: "Retake",
  },
  {
    id: "3",
    name: "Apex • Aim Arena",
    map: "aim_redline",
    region: "EU-Central",
    players: 6,
    maxPlayers: 16,
    status: "online",
    ip: "aim.apex.gg:27017",
    gameMode: "Deathmatch",
  },
  {
    id: "4",
    name: "Apex • Wingman Inferno",
    map: "de_inferno",
    region: "EU-West",
    players: 0,
    maxPlayers: 4,
    status: "maintenance",
    ip: "wm.apex.gg:27018",
    gameMode: "Wingman",
  },
];
