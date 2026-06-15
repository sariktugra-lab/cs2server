import { randomUUID } from "node:crypto";
import { request } from "undici";
import { config } from "./config.js";

/** Wallet shape returned by the backend (BigInt fields serialized as strings). */
export interface Wallet {
  id: string;
  userId: string;
  balance: string;
  lockedBalance: string;
  lifetimeEarned: string;
  lifetimeSpent: string;
  updatedAt: string;
}

export interface Transaction {
  id: string;
  amount: string;
  balanceAfter: string;
  description?: string | null;
}

class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

async function call<T>(
  method: "GET" | "POST",
  path: string,
  body?: unknown,
): Promise<T> {
  const res = await request(`${config.backend.url}${path}`, {
    method,
    headers: {
      "content-type": "application/json",
      "x-bot-key": config.backend.apiKey,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.body.text();
  const data = text ? JSON.parse(text) : null;

  if (res.statusCode >= 400) {
    const message = data?.message ?? `HTTP ${res.statusCode}`;
    throw new ApiError(res.statusCode, Array.isArray(message) ? message.join(", ") : message);
  }
  return data as T;
}

export const backend = {
  /** Read a user's wallet by their Discord id. */
  getBalance: (discordId: string) =>
    call<Wallet>("GET", `/economy/balance/${discordId}`),

  /**
   * Credit coins to the Discord user. A fresh referenceId makes the call
   * idempotent — safe to retry without double-crediting.
   */
  topUp: (discordId: string, amount: number, description: string) =>
    call<Transaction>("POST", "/economy/topup", {
      discordId,
      amount: String(amount),
      referenceId: randomUUID(),
      description,
    }),
};

export { ApiError };
