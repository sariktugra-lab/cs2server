/* eslint-disable @typescript-eslint/no-floating-promises */
/**
 * CS2 Server Platform — Database Seed
 * -----------------------------------------------------------------------------
 * Idempotent: every record is created with `upsert` keyed on a unique field, so
 * the script can be re-run safely. Run with: `npx prisma db seed`.
 */
import 'dotenv/config';
import * as bcrypt from 'bcrypt';
import { PrismaClient, Prisma } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

// -----------------------------------------------------------------------------
// 1. PERMISSIONS & ROLES (RBAC)
// -----------------------------------------------------------------------------
const PERMISSIONS: { resource: string; action: string; description: string }[] = [
  { resource: 'user', action: 'read', description: 'View users' },
  { resource: 'user', action: 'update', description: 'Edit users' },
  { resource: 'user', action: 'ban', description: 'Ban users' },
  { resource: 'market', action: 'manage', description: 'Manage market listings' },
  { resource: 'news', action: 'create', description: 'Publish news' },
  { resource: 'forum', action: 'moderate', description: 'Moderate forum' },
  { resource: 'report', action: 'handle', description: 'Handle reports' },
  { resource: 'server', action: 'manage', description: 'Manage servers' },
  { resource: 'economy', action: 'adjust', description: 'Adjust balances' },
  { resource: 'content', action: 'read', description: 'Read public content' },
];

const ROLES: {
  name: string;
  description: string;
  priority: number;
  isSystem: boolean;
  permissions: (p: { resource: string; action: string }) => boolean;
}[] = [
  {
    name: 'SUPER_ADMIN',
    description: 'Unrestricted platform owner access',
    priority: 1000,
    isSystem: true,
    permissions: () => true,
  },
  {
    name: 'ADMIN',
    description: 'Full platform access',
    priority: 100,
    isSystem: true,
    permissions: () => true,
  },
  {
    name: 'MODERATOR',
    description: 'Community & content moderation',
    priority: 50,
    isSystem: true,
    permissions: (p) =>
      ['forum', 'report', 'news', 'user'].includes(p.resource) && p.action !== 'ban'
        ? true
        : p.resource === 'user' && p.action === 'ban',
  },
  {
    name: 'VIP',
    description: 'VIP member',
    priority: 20,
    isSystem: true,
    permissions: (p) => p.resource === 'content',
  },
  {
    name: 'USER',
    description: 'Standard member',
    priority: 10,
    isSystem: true,
    permissions: (p) => p.resource === 'content' && p.action === 'read',
  },
];

async function seedRbac() {
  const permissionRecords = await Promise.all(
    PERMISSIONS.map((p) =>
      prisma.permission.upsert({
        where: { resource_action: { resource: p.resource, action: p.action } },
        update: { description: p.description, key: `${p.resource}.${p.action}` },
        create: {
          key: `${p.resource}.${p.action}`,
          resource: p.resource,
          action: p.action,
          description: p.description,
        },
      }),
    ),
  );

  const roleRecords: Record<string, string> = {};
  for (const role of ROLES) {
    const r = await prisma.role.upsert({
      where: { name: role.name },
      update: { description: role.description, priority: role.priority, isSystem: role.isSystem },
      create: {
        name: role.name,
        description: role.description,
        priority: role.priority,
        isSystem: role.isSystem,
      },
    });
    roleRecords[role.name] = r.id;

    const granted = permissionRecords.filter((p) =>
      role.permissions({ resource: p.resource, action: p.action }),
    );
    for (const perm of granted) {
      await prisma.rolePermission.upsert({
        where: { roleId_permissionId: { roleId: r.id, permissionId: perm.id } },
        update: {},
        create: { roleId: r.id, permissionId: perm.id },
      });
    }
  }
  return roleRecords;
}

// -----------------------------------------------------------------------------
// 2. USERS, PLAYERS, WALLETS, LINKED ACCOUNTS
// -----------------------------------------------------------------------------
async function seedUser(opts: {
  username: string;
  email: string;
  displayName: string;
  roleId: string;
  nickname: string;
  level: number;
  steamId64?: string;
  discordId?: string;
}) {
  const passwordHash = await bcrypt.hash('Password123!', 10);
  const user = await prisma.user.upsert({
    where: { email: opts.email },
    update: {},
    create: {
      username: opts.username,
      email: opts.email,
      passwordHash,
      displayName: opts.displayName,
      status: 'ACTIVE',
      emailVerified: true,
      roles: { create: { roleId: opts.roleId } },
      wallet: {
        create: { balance: BigInt(10_000), lifetimeEarned: BigInt(10_000) },
      },
      player: {
        create: {
          nickname: opts.nickname,
          level: opts.level,
          experience: BigInt(opts.level * 1000),
          rankTier: 'Gold Nova I',
          rankPoints: opts.level * 25,
          region: 'EU',
          country: 'TR',
          statistics: {
            create: {
              kills: BigInt(opts.level * 50),
              deaths: BigInt(opts.level * 40),
              assists: BigInt(opts.level * 12),
              headshots: BigInt(opts.level * 20),
              matchesPlayed: opts.level,
              matchesWon: Math.floor(opts.level * 0.55),
              kdRatio: new Prisma.Decimal(1.25),
              headshotPct: new Prisma.Decimal(40),
              winRatePct: new Prisma.Decimal(55),
            },
          },
        },
      },
    },
    include: { player: true },
  });

  if (opts.steamId64) {
    await prisma.steamAccount.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id,
        steamId64: opts.steamId64,
        personaName: opts.displayName,
        profileUrl: `https://steamcommunity.com/profiles/${opts.steamId64}`,
        countryCode: 'TR',
      },
    });
  }
  if (opts.discordId) {
    await prisma.discordAccount.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id,
        discordId: opts.discordId,
        username: opts.username,
        globalName: opts.displayName,
        isMember: true,
      },
    });
  }
  return user;
}

// -----------------------------------------------------------------------------
// 3. CATALOGUES: items, achievements, missions, case, battle pass, servers
// -----------------------------------------------------------------------------
async function seedItems() {
  const items: Prisma.ItemCreateInput[] = [
    {
      slug: 'ak47-redline',
      name: 'AK-47 | Redline',
      category: 'RIFLE',
      rarity: 'CLASSIFIED',
      quality: 'FIELD_TESTED',
      weaponType: 'AK-47',
      skinName: 'Redline',
      basePrice: BigInt(2500),
    },
    {
      slug: 'awp-dragon-lore',
      name: 'AWP | Dragon Lore',
      category: 'SNIPER',
      rarity: 'COVERT',
      quality: 'FACTORY_NEW',
      weaponType: 'AWP',
      skinName: 'Dragon Lore',
      basePrice: BigInt(500000),
    },
    {
      slug: 'karambit-fade',
      name: '★ Karambit | Fade',
      category: 'KNIFE',
      rarity: 'COVERT',
      quality: 'FACTORY_NEW',
      weaponType: 'Karambit',
      skinName: 'Fade',
      basePrice: BigInt(150000),
    },
    {
      slug: 'glock-water-elemental',
      name: 'Glock-18 | Water Elemental',
      category: 'PISTOL',
      rarity: 'RESTRICTED',
      quality: 'MINIMAL_WEAR',
      weaponType: 'Glock-18',
      skinName: 'Water Elemental',
      basePrice: BigInt(800),
    },
    {
      slug: 'sport-gloves-pandora',
      name: '★ Sport Gloves | Pandora\'s Box',
      category: 'GLOVES',
      rarity: 'COVERT',
      quality: 'FIELD_TESTED',
      weaponType: 'Sport Gloves',
      skinName: "Pandora's Box",
      basePrice: BigInt(120000),
    },
  ];

  const records: { id: string; slug: string }[] = [];
  for (const item of items) {
    records.push(
      await prisma.item.upsert({
        where: { slug: item.slug },
        update: {},
        create: item,
      }),
    );
  }
  return records;
}

async function seedAchievements() {
  const data: Prisma.AchievementCreateInput[] = [
    { slug: 'first-blood', name: 'First Blood', description: 'Get your first kill', category: 'COMBAT', points: 10, targetValue: 1 },
    { slug: 'headhunter', name: 'Headhunter', description: 'Land 1000 headshots', category: 'COMBAT', points: 50, targetValue: 1000 },
    { slug: 'bomb-expert', name: 'Bomb Expert', description: 'Defuse 100 bombs', category: 'OBJECTIVE', points: 40, targetValue: 100 },
    { slug: 'veteran', name: 'Veteran', description: 'Play 1000 matches', category: 'PROGRESSION', points: 100, targetValue: 1000 },
    { slug: 'collector', name: 'Collector', description: 'Own 50 unique items', category: 'COLLECTION', points: 60, targetValue: 50 },
  ];
  for (const a of data) {
    await prisma.achievement.upsert({ where: { slug: a.slug }, update: {}, create: a });
  }
}

async function seedMissions() {
  const data: Prisma.MissionCreateInput[] = [
    { slug: 'daily-kills', name: 'Daily Frags', description: 'Get 20 kills today', type: 'DAILY', metric: 'kills', targetValue: 20, rewardType: 'COIN', rewardValue: BigInt(500), battlePassXp: 250 },
    { slug: 'daily-win', name: 'Daily Victory', description: 'Win 1 match today', type: 'DAILY', metric: 'matches_won', targetValue: 1, rewardType: 'COIN', rewardValue: BigInt(750), battlePassXp: 300 },
    { slug: 'weekly-headshots', name: 'Weekly Sharpshooter', description: 'Land 100 headshots this week', type: 'WEEKLY', metric: 'headshots', targetValue: 100, rewardType: 'CASE', rewardValue: BigInt(1), battlePassXp: 1000 },
  ];
  for (const m of data) {
    await prisma.mission.upsert({ where: { slug: m.slug }, update: {}, create: m });
  }
}

async function seedCase(items: { id: string; slug: string }[]) {
  const lootCase = await prisma.case.upsert({
    where: { slug: 'phoenix-case' },
    update: {},
    create: {
      slug: 'phoenix-case',
      name: 'Phoenix Case',
      description: 'Contains weapon skins of varying rarity.',
      priceCoins: BigInt(250),
      keyRequired: true,
    },
  });

  // drop-table rows (isWinRecord=false)
  const drops = [
    { slug: 'glock-water-elemental', rarity: 'RESTRICTED' as const, chance: 79.92 },
    { slug: 'ak47-redline', rarity: 'CLASSIFIED' as const, chance: 15.98 },
    { slug: 'awp-dragon-lore', rarity: 'COVERT' as const, chance: 3.2 },
    { slug: 'karambit-fade', rarity: 'COVERT' as const, chance: 0.9 },
  ];
  for (const d of drops) {
    const item = items.find((i) => i.slug === d.slug);
    if (!item) continue;
    // No natural unique key for drop rows; guard against duplicates manually.
    const existing = await prisma.caseReward.findFirst({
      where: { caseId: lootCase.id, itemId: item.id, isWinRecord: false },
    });
    if (!existing) {
      await prisma.caseReward.create({
        data: {
          caseId: lootCase.id,
          itemId: item.id,
          rewardType: 'ITEM',
          rarity: d.rarity,
          dropChance: new Prisma.Decimal(d.chance),
          isWinRecord: false,
        },
      });
    }
  }
  return lootCase;
}

async function seedBattlePass() {
  const bp = await prisma.battlePass.upsert({
    where: { season: 1 },
    update: {},
    create: {
      name: 'Season 1: Ignition',
      season: 1,
      description: 'The inaugural CS2 community battle pass.',
      priceCoins: BigInt(1000),
      maxLevel: 100,
      xpPerLevel: 1000,
      isActive: true,
      startsAt: new Date('2026-01-01'),
      endsAt: new Date('2026-12-31'),
    },
  });

  for (let level = 1; level <= 5; level++) {
    const lvl = await prisma.battlePassLevel.upsert({
      where: { battlePassId_level: { battlePassId: bp.id, level } },
      update: {},
      create: { battlePassId: bp.id, level, xpRequired: level * 1000 },
    });
    // free + premium reward per level (guard duplicates)
    const exists = await prisma.battlePassReward.findFirst({ where: { levelId: lvl.id } });
    if (!exists) {
      await prisma.battlePassReward.createMany({
        data: [
          { levelId: lvl.id, isPremium: false, rewardType: 'COIN', rewardValue: BigInt(100 * level) },
          { levelId: lvl.id, isPremium: true, rewardType: 'BATTLE_PASS_XP', rewardValue: BigInt(250) },
        ],
      });
    }
  }
  return bp;
}

async function seedServers() {
  const servers: Prisma.ServerStatusCreateInput[] = [
    { name: 'EU Competitive #1', ipAddress: '185.10.20.30', port: 27015, region: 'EU', mapName: 'de_dust2', gameMode: 'COMPETITIVE', state: 'ONLINE', currentPlayers: 8, maxPlayers: 10, tickRate: 128 },
    { name: 'EU Retake #1', ipAddress: '185.10.20.31', port: 27016, region: 'EU', mapName: 'de_mirage', gameMode: 'RETAKE', state: 'ONLINE', currentPlayers: 6, maxPlayers: 10, tickRate: 128, isVipOnly: true },
    { name: 'NA Deathmatch #1', ipAddress: '172.16.5.10', port: 27015, region: 'NA', mapName: 'de_inferno', gameMode: 'DEATHMATCH', state: 'MAINTENANCE', currentPlayers: 0, maxPlayers: 16, tickRate: 64 },
  ];
  const records: { id: string }[] = [];
  for (const s of servers) {
    records.push(
      await prisma.serverStatus.upsert({
        where: { ipAddress_port: { ipAddress: s.ipAddress, port: s.port } },
        update: { state: s.state, currentPlayers: s.currentPlayers },
        create: s,
      }),
    );
  }
  return records;
}

// -----------------------------------------------------------------------------
// 4. SOCIAL: clan, news, forum, gallery, event
// -----------------------------------------------------------------------------
async function seedClan(ownerPlayerId: string, ownerUserId: string) {
  const clan = await prisma.clan.upsert({
    where: { tag: 'CS2' },
    update: {},
    create: {
      name: 'CS2 Founders',
      tag: 'CS2',
      description: 'The founding clan of the community.',
      ownerId: ownerUserId,
      isVerified: true,
      coins: BigInt(50_000),
    },
  });
  await prisma.clanMember.upsert({
    where: { playerId: ownerPlayerId },
    update: {},
    create: { clanId: clan.id, playerId: ownerPlayerId, role: 'OWNER', status: 'ACTIVE' },
  });
  await prisma.player.update({ where: { id: ownerPlayerId }, data: { clanId: clan.id } });
  return clan;
}

async function seedContent(authorId: string) {
  await prisma.news.upsert({
    where: { slug: 'welcome-to-cs2-platform' },
    update: {},
    create: {
      slug: 'welcome-to-cs2-platform',
      title: 'Welcome to the CS2 Community Platform',
      excerpt: 'Servers, stats, battle pass and more are now live.',
      content: 'We are thrilled to launch the platform. Connect your Steam account to get started!',
      authorId,
      status: 'PUBLISHED',
      isPinned: true,
      publishedAt: new Date(),
      tags: ['announcement', 'launch'],
    },
  });

  const category = await prisma.forumCategory.upsert({
    where: { slug: 'general-discussion' },
    update: {},
    create: { slug: 'general-discussion', name: 'General Discussion', description: 'Talk about anything CS2.', position: 1 },
  });
  const topic = await prisma.forumTopic.upsert({
    where: { slug: 'introduce-yourself' },
    update: {},
    create: { categoryId: category.id, authorId, slug: 'introduce-yourself', title: 'Introduce Yourself!' },
  });
  const hasPost = await prisma.forumPost.findFirst({ where: { topicId: topic.id } });
  if (!hasPost) {
    await prisma.forumPost.create({
      data: { topicId: topic.id, authorId, content: 'Hi everyone, admin here. Welcome aboard!' },
    });
  }

  await prisma.event.upsert({
    where: { slug: 'launch-tournament' },
    update: {},
    create: {
      slug: 'launch-tournament',
      title: 'Launch 5v5 Tournament',
      description: 'Compete for the prize pool in our launch tournament.',
      organizerId: authorId,
      status: 'SCHEDULED',
      prizePool: BigInt(100_000),
      maxParticipants: 80,
      startsAt: new Date('2026-07-01'),
    },
  });
}

// -----------------------------------------------------------------------------
// 5. A SAMPLE MATCH WITH ROUNDS
// -----------------------------------------------------------------------------
async function seedMatch(serverId: string, players: { id: string }[]) {
  const existing = await prisma.matchHistory.findUnique({ where: { matchCode: 'SEED-MATCH-0001' } });
  if (existing) return existing;

  const match = await prisma.matchHistory.create({
    data: {
      matchCode: 'SEED-MATCH-0001',
      mode: 'COMPETITIVE',
      mapName: 'de_dust2',
      serverId,
      scoreTeamA: 16,
      scoreTeamB: 12,
      winningTeam: 'CT',
      totalRounds: 28,
      durationSec: 2400,
      startedAt: new Date(Date.now() - 2400 * 1000),
      endedAt: new Date(),
    },
  });

  // round records
  for (let n = 1; n <= 3; n++) {
    await prisma.round.create({
      data: {
        matchId: match.id,
        roundNumber: n,
        winningTeam: n % 2 === 0 ? 'T' : 'CT',
        endReason: n % 2 === 0 ? 'BOMB_EXPLODED' : 'T_ELIMINATED',
        durationSec: 90,
        bombPlanted: n % 2 === 0,
        mvpPlayerId: players[0]?.id,
        scoreTeamA: Math.ceil(n / 2),
        scoreTeamB: Math.floor(n / 2),
      },
    });
  }

  // participants
  for (const [i, p] of players.entries()) {
    await prisma.matchPlayer.upsert({
      where: { matchId_playerId: { matchId: match.id, playerId: p.id } },
      update: {},
      create: {
        matchId: match.id,
        playerId: p.id,
        team: i % 2 === 0 ? 'CT' : 'T',
        result: i % 2 === 0 ? 'WIN' : 'LOSS',
        kills: 18 - i,
        deaths: 14 + i,
        assists: 5,
        headshots: 9,
        mvps: i === 0 ? 4 : 1,
        score: 60 - i * 5,
        damage: 2200 - i * 100,
        mmrChange: i % 2 === 0 ? 25 : -22,
      },
    });
  }
  return match;
}

// -----------------------------------------------------------------------------
// MAIN
// -----------------------------------------------------------------------------
async function main() {
  console.log('🌱  Seeding database...');

  const roles = await seedRbac();
  console.log('  ✓ RBAC (permissions + roles)');

  await seedUser({
    username: 'superadmin',
    email: 'superadmin@cs2server.gg',
    displayName: 'Super Administrator',
    roleId: roles.SUPER_ADMIN,
    nickname: 'OwnerRoot',
    level: 99,
    steamId64: '76561198000000000',
  });
  const admin = await seedUser({
    username: 'admin',
    email: 'admin@cs2server.gg',
    displayName: 'Administrator',
    roleId: roles.ADMIN,
    nickname: 'AdminAce',
    level: 50,
    steamId64: '76561198000000001',
    discordId: '100000000000000001',
  });
  const mod = await seedUser({
    username: 'moderator',
    email: 'mod@cs2server.gg',
    displayName: 'Moderator',
    roleId: roles.MODERATOR,
    nickname: 'ModMaster',
    level: 30,
    steamId64: '76561198000000002',
  });
  const player1 = await seedUser({
    username: 'player1',
    email: 'player1@cs2server.gg',
    displayName: 'Player One',
    roleId: roles.USER,
    nickname: 'NoScopeNinja',
    level: 15,
    steamId64: '76561198000000003',
  });
  console.log('  ✓ Users + players + wallets + linked accounts');

  // VIP for admin
  await prisma.vip.upsert({
    where: { userId: admin.id },
    update: {},
    create: {
      userId: admin.id,
      tier: 'DIAMOND',
      status: 'ACTIVE',
      autoRenew: true,
      expiresAt: new Date('2027-01-01'),
    },
  });

  const items = await seedItems();
  console.log('  ✓ Items catalogue');

  // give admin one inventory item
  const existingInv = await prisma.inventory.findFirst({
    where: { userId: admin.id, itemId: items[0].id },
  });
  if (!existingInv) {
    await prisma.inventory.create({
      data: {
        userId: admin.id,
        itemId: items[0].id,
        quantity: 1,
        isEquipped: true,
        floatValue: new Prisma.Decimal(0.21),
        acquiredVia: 'reward',
      },
    });
  }

  await seedAchievements();
  await seedMissions();
  console.log('  ✓ Achievements + missions');

  await seedCase(items);
  await seedBattlePass();
  console.log('  ✓ Case + battle pass');

  const servers = await seedServers();
  console.log('  ✓ Servers');

  if (admin.player) {
    await seedClan(admin.player.id, admin.id);
    console.log('  ✓ Clan');
  }

  await seedContent(admin.id);
  console.log('  ✓ News + forum + event');

  const modPlayer = await prisma.player.findUnique({ where: { userId: mod.id } });
  const players = [admin.player, modPlayer, player1.player]
    .filter((p): p is NonNullable<typeof p> => p != null)
    .map((p) => ({ id: p.id }));
  await seedMatch(servers[0].id, players);
  console.log('  ✓ Sample match + rounds + participants');

  // a welcome notification
  await prisma.notification.create({
    data: {
      userId: player1.id,
      type: 'SYSTEM',
      title: 'Welcome!',
      message: 'Thanks for joining the CS2 community platform.',
    },
  });

  console.log('✅  Seed complete.');
}

main()
  .catch((e) => {
    console.error('❌  Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
