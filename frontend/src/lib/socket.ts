"use client";

import { io, type Socket } from "socket.io-client";
import { env } from "@/config/env";
import { getAccessToken } from "@/lib/api/axios";

/**
 * Lazily-created singleton Socket.io client. Real-time features (live matches,
 * server status, chat) share one connection.
 */
let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket) {
    socket = io(env.NEXT_PUBLIC_WS_URL, {
      autoConnect: false,
      transports: ["websocket"],
      auth: (cb) => cb({ token: getAccessToken() }),
    });
  }
  return socket;
}

export function connectSocket(): Socket {
  const s = getSocket();
  if (!s.connected) s.connect();
  return s;
}

export function disconnectSocket(): void {
  if (socket?.connected) socket.disconnect();
}
