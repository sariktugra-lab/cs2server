import { Client, Collection, Events, GatewayIntentBits, MessageFlags } from "discord.js";
import { config } from "./config.js";
import { commands } from "./commands.js";

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

// Index commands by name for O(1) dispatch.
const registry = new Collection(commands.map((c) => [c.data.name, c]));

client.once(Events.ClientReady, (c) => {
  console.log(`🤖 Giriş yapıldı: ${c.user.tag} — ${registry.size} komut hazır.`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const command = registry.get(interaction.commandName);
  if (!command) return;

  try {
    await command.execute(interaction);
  } catch (err) {
    console.error(`'${interaction.commandName}' komutunda hata:`, err);
    const content = "❌ Komut çalıştırılırken bir hata oluştu.";
    if (interaction.deferred || interaction.replied) {
      await interaction.editReply({ content }).catch(() => {});
    } else {
      await interaction.reply({ content, flags: MessageFlags.Ephemeral }).catch(() => {});
    }
  }
});

client.login(config.discord.token);
