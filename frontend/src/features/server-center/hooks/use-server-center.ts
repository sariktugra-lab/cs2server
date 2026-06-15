"use client";

import { useEffect, useState } from "react";
import { getSocket } from "@/lib/socket";
import { SERVERS, SOCKET_EVENTS } from "../constants";
import { INITIAL_SNAPSHOTS, MAP_HISTORY, PLAYER_HISTORY } from "../data";
import { nextTick } from "../simulator";
import type {
  ConnectionEvent,
  DataSource,
  KillFeedEntry,
  MvpInfo,
  ServerCenterSnapshot,
  ServerLiveState,
} from "../types";

const clone = (s: ServerCenterSnapshot): ServerCenterSnapshot =>
  JSON.parse(JSON.stringify(s)) as ServerCenterSnapshot;

/**
 * Realtime server-center data source.
 *
 * Connects to the Socket.io feed and subscribes to the selected server. When no
 * backend is reachable (e.g. local dev) it transparently falls back to an
 * in-browser simulator producing the exact same event shape, so the dashboard
 * is always live. `autoRefresh` pauses/resumes the stream.
 */
export function useServerCenter() {
  const [serverId, setServerId] = useState(SERVERS[0].id);
  const [snapshot, setSnapshot] = useState<ServerCenterSnapshot>(() =>
    clone(INITIAL_SNAPSHOTS[SERVERS[0].id]),
  );
  const [source, setSource] = useState<DataSource>("connecting");
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Fresh snapshot when switching servers.
  useEffect(() => {
    setSnapshot(clone(INITIAL_SNAPSHOTS[serverId]));
  }, [serverId]);

  useEffect(() => {
    if (!autoRefresh) {
      setSource("paused");
      return;
    }
    setSource("connecting");

    let active = true;
    let simTimer: ReturnType<typeof setInterval> | null = null;
    let fallbackTimer: ReturnType<typeof setTimeout> | null = null;
    const socket = getSocket();

    const startSim = () => {
      if (!active || simTimer) return;
      setSource("simulation");
      simTimer = setInterval(() => setSnapshot((prev) => nextTick(prev)), 1000);
    };

    const onConnect = () => {
      if (!active) return;
      setSource("socket");
      socket.emit(SOCKET_EVENTS.subscribe, serverId);
    };
    const onSnapshot = (snap: ServerCenterSnapshot) =>
      active && setSnapshot(snap);
    const onMetrics = (m: Partial<ServerLiveState>) =>
      active && setSnapshot((p) => ({ ...p, live: { ...p.live, ...m } }));
    const onKill = (k: KillFeedEntry) =>
      active && setSnapshot((p) => ({ ...p, killFeed: [k, ...p.killFeed].slice(0, 12) }));
    const onConn = (c: ConnectionEvent) =>
      active && setSnapshot((p) => ({ ...p, connections: [c, ...p.connections].slice(0, 8) }));
    const onMvp = (mv: MvpInfo) => active && setSnapshot((p) => ({ ...p, mvp: mv }));

    const detach = () => {
      socket.off("connect", onConnect);
      socket.off("connect_error", onError);
      socket.off(SOCKET_EVENTS.snapshot, onSnapshot);
      socket.off(SOCKET_EVENTS.metrics, onMetrics);
      socket.off(SOCKET_EVENTS.kill, onKill);
      socket.off(SOCKET_EVENTS.connection, onConn);
      socket.off(SOCKET_EVENTS.mvp, onMvp);
    };

    const fallback = () => {
      if (socket.connected) return;
      detach();
      try {
        socket.disconnect();
      } catch {
        /* noop */
      }
      startSim();
    };
    const onError = () => fallback();

    socket.on("connect", onConnect);
    socket.on("connect_error", onError);
    socket.on(SOCKET_EVENTS.snapshot, onSnapshot);
    socket.on(SOCKET_EVENTS.metrics, onMetrics);
    socket.on(SOCKET_EVENTS.kill, onKill);
    socket.on(SOCKET_EVENTS.connection, onConn);
    socket.on(SOCKET_EVENTS.mvp, onMvp);

    try {
      socket.connect();
    } catch {
      startSim();
    }
    // No live backend? Fall back promptly so the dashboard stays alive.
    fallbackTimer = setTimeout(fallback, 1200);

    return () => {
      active = false;
      if (simTimer) clearInterval(simTimer);
      if (fallbackTimer) clearTimeout(fallbackTimer);
      if (socket.connected) socket.emit(SOCKET_EVENTS.unsubscribe, serverId);
      detach();
    };
  }, [serverId, autoRefresh]);

  return {
    serverId,
    setServerId,
    snapshot,
    source,
    autoRefresh,
    setAutoRefresh,
    servers: SERVERS,
    mapHistory: MAP_HISTORY,
    playerHistory: PLAYER_HISTORY,
  };
}

export type UseServerCenter = ReturnType<typeof useServerCenter>;
