import { REST, Routes } from "discord.js";
import { config } from "./config.js";
import { commands } from "./commands.js";

/**
 * Registers the slash commands with Discord. Run once after changing commands:
 *   npm run deploy-commands
 * With DISCORD_GUILD_ID set, commands appear instantly in that guild (dev).
 * Without it, they register globally (can take up to ~1h to propagate).
 */
const body = commands.map((c) => c.data.toJSON());
const rest = new REST({ version: "10" }).setToken(config.discord.token);

async function main() {
  try {
    if (config.discord.guildId) {
      await rest.put(
        Routes.applicationGuildCommands(config.discord.clientId, config.discord.guildId),
        { body },
      );
      console.log(`✅ ${body.length} guild komutu kaydedildi (${config.discord.guildId}).`);
    } else {
      await rest.put(Routes.applicationCommands(config.discord.clientId), { body });
      console.log(`✅ ${body.length} global komut kaydedildi.`);
    }
  } catch (err) {
    console.error("Komut kaydı başarısız:", err);
    process.exit(1);
  }
}

main();
