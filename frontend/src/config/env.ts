import { z } from "zod";

/**
 * Validated, type-safe access to public runtime configuration.
 * Only `NEXT_PUBLIC_*` vars are available on the client.
 */
const clientSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_API_URL: z.string().url().default("http://localhost:4000/api"),
  NEXT_PUBLIC_WS_URL: z.string().url().default("http://localhost:4000"),
});

const parsed = clientSchema.safeParse({
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  NEXT_PUBLIC_WS_URL: process.env.NEXT_PUBLIC_WS_URL,
});

if (!parsed.success) {
  // Fail fast in development; never silently ship a misconfigured client.
  console.error(
    "❌ Invalid public environment variables:",
    parsed.error.flatten().fieldErrors,
  );
  throw new Error("Invalid public environment variables.");
}

export const env = parsed.data;
export type Env = typeof env;
