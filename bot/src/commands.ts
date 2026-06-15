import {
  ChatInputCommandInteraction,
  GuildMember,
  PermissionFlagsBits,
  SlashCommandBuilder,
  type SlashCommandOptionsOnlyBuilder,
} from "discord.js";
import { backend, ApiError } from "./api.js";
import { config } from "./config.js";

const fmt = (coins: string | number) =>
  `${Number(coins).toLocaleString("tr-TR")} 🪙`;

/** True if the member may run admin commands. */
function isAdmin(member: GuildMember | null): boolean {
  if (!member) return false;
  if (config.discord.adminRoleId) {
    return member.roles.cache.has(config.discord.adminRoleId);
  }
  return member.permissions.has(PermissionFlagsBits.ManageGuild);
}

interface Command {
  data: SlashCommandBuilder | SlashCommandOptionsOnlyBuilder;
  execute: (interaction: ChatInputCommandInteraction) => Promise<void>;
}

const bakiye: Command = {
  data: new SlashCommandBuilder()
    .setName("bakiye")
    .setDescription("Coin bakiyeni görüntüle")
    .addUserOption((opt) =>
      opt
        .setName("kullanıcı")
        .setDescription("Başka bir kullanıcının bakiyesi (sadece yetkililer)")
        .setRequired(false),
    ),
  async execute(interaction) {
    const target = interaction.options.getUser("kullanıcı");
    const member = interaction.member as GuildMember | null;

    if (target && target.id !== interaction.user.id && !isAdmin(member)) {
      await interaction.reply({
        content: "Başkasının bakiyesini görüntülemek için yetkin yok.",
        ephemeral: true,
      });
      return;
    }

    const user = target ?? interaction.user;
    await interaction.deferReply({ ephemeral: true });

    try {
      const wallet = await backend.getBalance(user.id);
      const who = target ? `${user.username} kullanıcısının bakiyesi` : "Bakiyen";
      await interaction.editReply(
        `💰 ${who}: **${fmt(wallet.balance)}**\n` +
          `Toplam kazanılan: ${fmt(wallet.lifetimeEarned)} · Harcanan: ${fmt(wallet.lifetimeSpent)}`,
      );
    } catch (err) {
      await interaction.editReply(errorMessage(err, user.username));
    }
  },
};

const bakiyeEkle: Command = {
  data: new SlashCommandBuilder()
    .setName("bakiye-ekle")
    .setDescription("Bir kullanıcıya coin yükle (yetkili)")
    .addUserOption((opt) =>
      opt.setName("kullanıcı").setDescription("Coin yüklenecek kullanıcı").setRequired(true),
    )
    .addIntegerOption((opt) =>
      opt
        .setName("miktar")
        .setDescription("Yüklenecek coin miktarı")
        .setMinValue(1)
        .setRequired(true),
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
  async execute(interaction) {
    const member = interaction.member as GuildMember | null;
    if (!isAdmin(member)) {
      await interaction.reply({ content: "Bu komut için yetkin yok.", ephemeral: true });
      return;
    }

    const user = interaction.options.getUser("kullanıcı", true);
    const amount = interaction.options.getInteger("miktar", true);

    if (user.bot) {
      await interaction.reply({ content: "Botlara coin yüklenemez.", ephemeral: true });
      return;
    }

    await interaction.deferReply({ ephemeral: true });

    try {
      const tx = await backend.topUp(
        user.id,
        amount,
        `Discord yükleme — ${interaction.user.tag}`,
      );
      await interaction.editReply(
        `✅ ${user} hesabına **${fmt(amount)}** yüklendi.\nYeni bakiye: **${fmt(tx.balanceAfter)}**`,
      );
    } catch (err) {
      await interaction.editReply(errorMessage(err, user.username));
    }
  },
};

function errorMessage(err: unknown, username: string): string {
  if (err instanceof ApiError) {
    if (err.status === 404) {
      return `⚠️ **${username}** henüz Discord hesabını platforma bağlamamış. Önce siteden Discord ile giriş yapmalı.`;
    }
    return `❌ İşlem başarısız: ${err.message}`;
  }
  console.error(err);
  return "❌ Backend'e ulaşılamadı. Daha sonra tekrar dene.";
}

export const commands: Command[] = [bakiye, bakiyeEkle];
