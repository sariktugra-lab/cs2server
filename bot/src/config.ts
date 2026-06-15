import "dotenv/config";

/** Reads a required env var or exits with a clear message. */
function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    console.error(`❌ Missing required env var: ${name}`);
    process.exit(1);
  }
  return value;
}

export const config = {
  discord: {
    token: required("DISCORD_TOKEN"),
    clientId: required("DISCORD_CLIENT_ID"),
    guildId: process.env.DISCORD_GUILD_ID || "",
    adminRoleId: process.env.ADMIN_ROLE_ID || "",
  },
  backend: {
    url: (process.env.BACKEND_URL || "http://localhost:4000/api").replace(/\/$/, ""),
    apiKey: required("BOT_API_KEY"),
  },
};
