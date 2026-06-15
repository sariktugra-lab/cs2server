-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "UserStatus" AS ENUM ('PENDING', 'ACTIVE', 'SUSPENDED', 'BANNED', 'DELETED');

-- CreateEnum
CREATE TYPE "AuthProvider" AS ENUM ('LOCAL', 'STEAM', 'DISCORD');

-- CreateEnum
CREATE TYPE "Team" AS ENUM ('T', 'CT', 'SPECTATOR');

-- CreateEnum
CREATE TYPE "MatchResult" AS ENUM ('WIN', 'LOSS', 'DRAW', 'ABANDONED');

-- CreateEnum
CREATE TYPE "MatchMode" AS ENUM ('COMPETITIVE', 'WINGMAN', 'CASUAL', 'DEATHMATCH', 'RETAKE', 'SCRIMMAGE', 'ARMS_RACE');

-- CreateEnum
CREATE TYPE "RoundEndReason" AS ENUM ('BOMB_DEFUSED', 'BOMB_EXPLODED', 'CT_ELIMINATED', 'T_ELIMINATED', 'TIME_EXPIRED', 'HOSTAGE_RESCUED', 'SURRENDER');

-- CreateEnum
CREATE TYPE "ClanRole" AS ENUM ('OWNER', 'CO_LEADER', 'OFFICER', 'MEMBER', 'RECRUIT');

-- CreateEnum
CREATE TYPE "ClanMemberStatus" AS ENUM ('ACTIVE', 'INVITED', 'REQUESTED', 'LEFT', 'KICKED');

-- CreateEnum
CREATE TYPE "TransactionType" AS ENUM ('CREDIT', 'DEBIT', 'PURCHASE', 'REWARD', 'REFUND', 'TRANSFER_IN', 'TRANSFER_OUT', 'MARKET_SALE', 'MARKET_BUY', 'ADMIN_ADJUST');

-- CreateEnum
CREATE TYPE "TransactionStatus" AS ENUM ('PENDING', 'COMPLETED', 'FAILED', 'REVERSED');

-- CreateEnum
CREATE TYPE "ItemRarity" AS ENUM ('CONSUMER', 'INDUSTRIAL', 'MIL_SPEC', 'RESTRICTED', 'CLASSIFIED', 'COVERT', 'CONTRABAND', 'EXTRAORDINARY');

-- CreateEnum
CREATE TYPE "ItemCategory" AS ENUM ('KNIFE', 'GLOVES', 'RIFLE', 'PISTOL', 'SMG', 'SNIPER', 'SHOTGUN', 'MACHINEGUN', 'STICKER', 'AGENT', 'MUSIC_KIT', 'GRAFFITI', 'PATCH', 'CASE', 'KEY', 'COIN', 'BADGE', 'OTHER');

-- CreateEnum
CREATE TYPE "ItemQuality" AS ENUM ('FACTORY_NEW', 'MINIMAL_WEAR', 'FIELD_TESTED', 'WELL_WORN', 'BATTLE_SCARRED', 'NOT_PAINTED');

-- CreateEnum
CREATE TYPE "MarketListingStatus" AS ENUM ('ACTIVE', 'SOLD', 'CANCELLED', 'EXPIRED', 'PENDING');

-- CreateEnum
CREATE TYPE "PurchaseStatus" AS ENUM ('PENDING', 'COMPLETED', 'FAILED', 'REFUNDED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "PaymentMethod" AS ENUM ('COINS', 'CREDIT_CARD', 'PAYPAL', 'CRYPTO', 'STEAM_WALLET', 'GIFT');

-- CreateEnum
CREATE TYPE "VipTier" AS ENUM ('BRONZE', 'SILVER', 'GOLD', 'PLATINUM', 'DIAMOND');

-- CreateEnum
CREATE TYPE "VipStatus" AS ENUM ('ACTIVE', 'EXPIRED', 'CANCELLED', 'PENDING');

-- CreateEnum
CREATE TYPE "AchievementCategory" AS ENUM ('COMBAT', 'OBJECTIVE', 'PROGRESSION', 'SOCIAL', 'ECONOMY', 'COLLECTION', 'SPECIAL');

-- CreateEnum
CREATE TYPE "RewardType" AS ENUM ('COIN', 'ITEM', 'XP', 'VIP', 'CASE', 'BADGE', 'BATTLE_PASS_XP');

-- CreateEnum
CREATE TYPE "MissionType" AS ENUM ('DAILY', 'WEEKLY', 'SEASONAL', 'EVENT', 'ACHIEVEMENT');

-- CreateEnum
CREATE TYPE "ProgressStatus" AS ENUM ('NOT_STARTED', 'IN_PROGRESS', 'COMPLETED', 'CLAIMED', 'EXPIRED');

-- CreateEnum
CREATE TYPE "ContentStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'ARCHIVED', 'HIDDEN');

-- CreateEnum
CREATE TYPE "CommentableType" AS ENUM ('NEWS', 'GALLERY', 'EVENT', 'FORUM_POST');

-- CreateEnum
CREATE TYPE "ReportStatus" AS ENUM ('OPEN', 'UNDER_REVIEW', 'RESOLVED', 'REJECTED', 'ESCALATED');

-- CreateEnum
CREATE TYPE "ReportReason" AS ENUM ('CHEATING', 'TOXICITY', 'GRIEFING', 'SPAM', 'INAPPROPRIATE_CONTENT', 'IMPERSONATION', 'EXPLOIT_ABUSE', 'OTHER');

-- CreateEnum
CREATE TYPE "BanType" AS ENUM ('GAME', 'CHAT', 'FORUM', 'MARKET', 'FULL');

-- CreateEnum
CREATE TYPE "BanStatus" AS ENUM ('ACTIVE', 'EXPIRED', 'REVOKED', 'PERMANENT');

-- CreateEnum
CREATE TYPE "NotificationType" AS ENUM ('SYSTEM', 'FRIEND_REQUEST', 'CLAN_INVITE', 'MATCH_RESULT', 'REWARD', 'PURCHASE', 'REPORT_UPDATE', 'BAN', 'MARKET', 'ACHIEVEMENT', 'BATTLE_PASS', 'EVENT');

-- CreateEnum
CREATE TYPE "ServerState" AS ENUM ('ONLINE', 'OFFLINE', 'MAINTENANCE', 'FULL', 'RESTARTING');

-- CreateEnum
CREATE TYPE "EventStatus" AS ENUM ('SCHEDULED', 'ONGOING', 'COMPLETED', 'CANCELLED', 'POSTPONED');

-- CreateEnum
CREATE TYPE "AiAnalysisType" AS ENUM ('ANTICHEAT', 'MATCH_REVIEW', 'BEHAVIOR', 'PERFORMANCE', 'TOXICITY_DETECTION', 'HIGHLIGHT');

-- CreateEnum
CREATE TYPE "AiAnalysisStatus" AS ENUM ('QUEUED', 'PROCESSING', 'COMPLETED', 'FAILED');

-- CreateTable
CREATE TABLE "users" (
    "id" UUID NOT NULL,
    "username" VARCHAR(32) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "password_hash" VARCHAR(255),
    "display_name" VARCHAR(64),
    "avatar_url" VARCHAR(512),
    "status" "UserStatus" NOT NULL DEFAULT 'PENDING',
    "auth_provider" "AuthProvider" NOT NULL DEFAULT 'LOCAL',
    "email_verified" BOOLEAN NOT NULL DEFAULT false,
    "two_factor_enabled" BOOLEAN NOT NULL DEFAULT false,
    "last_login_at" TIMESTAMP(3),
    "last_login_ip" VARCHAR(45),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "roles" (
    "id" UUID NOT NULL,
    "name" VARCHAR(32) NOT NULL,
    "description" VARCHAR(255),
    "priority" INTEGER NOT NULL DEFAULT 0,
    "is_system" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "roles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "permissions" (
    "id" UUID NOT NULL,
    "key" VARCHAR(64) NOT NULL,
    "description" VARCHAR(255),
    "resource" VARCHAR(48) NOT NULL,
    "action" VARCHAR(48) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "permissions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_roles" (
    "user_id" UUID NOT NULL,
    "role_id" UUID NOT NULL,
    "assigned_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_roles_pkey" PRIMARY KEY ("user_id","role_id")
);

-- CreateTable
CREATE TABLE "role_permissions" (
    "role_id" UUID NOT NULL,
    "permission_id" UUID NOT NULL,
    "granted_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "role_permissions_pkey" PRIMARY KEY ("role_id","permission_id")
);

-- CreateTable
CREATE TABLE "steam_accounts" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "steam_id_64" VARCHAR(20) NOT NULL,
    "steam_id" VARCHAR(32),
    "profile_url" VARCHAR(512),
    "persona_name" VARCHAR(64),
    "avatar_hash" VARCHAR(64),
    "country_code" VARCHAR(2),
    "vac_banned" BOOLEAN NOT NULL DEFAULT false,
    "trade_banned" BOOLEAN NOT NULL DEFAULT false,
    "linked_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "steam_accounts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "discord_accounts" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "discord_id" VARCHAR(20) NOT NULL,
    "username" VARCHAR(64) NOT NULL,
    "discriminator" VARCHAR(8),
    "global_name" VARCHAR(64),
    "avatar_hash" VARCHAR(64),
    "access_token" VARCHAR(512),
    "refresh_token" VARCHAR(512),
    "is_member" BOOLEAN NOT NULL DEFAULT false,
    "linked_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "discord_accounts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "players" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "nickname" VARCHAR(48) NOT NULL,
    "level" INTEGER NOT NULL DEFAULT 1,
    "experience" BIGINT NOT NULL DEFAULT 0,
    "rank_tier" VARCHAR(32),
    "rank_points" INTEGER NOT NULL DEFAULT 0,
    "region" VARCHAR(32),
    "country" VARCHAR(2),
    "bio" VARCHAR(512),
    "is_online" BOOLEAN NOT NULL DEFAULT false,
    "last_seen_at" TIMESTAMP(3),
    "clan_id" UUID,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "players_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "statistics" (
    "id" UUID NOT NULL,
    "player_id" UUID NOT NULL,
    "kills" BIGINT NOT NULL DEFAULT 0,
    "deaths" BIGINT NOT NULL DEFAULT 0,
    "assists" BIGINT NOT NULL DEFAULT 0,
    "headshots" BIGINT NOT NULL DEFAULT 0,
    "shots_fired" BIGINT NOT NULL DEFAULT 0,
    "shots_hit" BIGINT NOT NULL DEFAULT 0,
    "damage_dealt" BIGINT NOT NULL DEFAULT 0,
    "mvps" INTEGER NOT NULL DEFAULT 0,
    "rounds_played" BIGINT NOT NULL DEFAULT 0,
    "rounds_won" BIGINT NOT NULL DEFAULT 0,
    "matches_played" INTEGER NOT NULL DEFAULT 0,
    "matches_won" INTEGER NOT NULL DEFAULT 0,
    "bombs_planted" INTEGER NOT NULL DEFAULT 0,
    "bombs_defused" INTEGER NOT NULL DEFAULT 0,
    "hostages_rescued" INTEGER NOT NULL DEFAULT 0,
    "clutches_won" INTEGER NOT NULL DEFAULT 0,
    "knife_kills" INTEGER NOT NULL DEFAULT 0,
    "no_scope_kills" INTEGER NOT NULL DEFAULT 0,
    "play_time_seconds" BIGINT NOT NULL DEFAULT 0,
    "kd_ratio" DECIMAL(6,3) NOT NULL DEFAULT 0,
    "headshot_pct" DECIMAL(5,2) NOT NULL DEFAULT 0,
    "accuracy_pct" DECIMAL(5,2) NOT NULL DEFAULT 0,
    "win_rate_pct" DECIMAL(5,2) NOT NULL DEFAULT 0,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "statistics_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "match_history" (
    "id" UUID NOT NULL,
    "match_code" VARCHAR(64) NOT NULL,
    "mode" "MatchMode" NOT NULL DEFAULT 'COMPETITIVE',
    "map_name" VARCHAR(48) NOT NULL,
    "server_id" UUID,
    "score_team_a" INTEGER NOT NULL DEFAULT 0,
    "score_team_b" INTEGER NOT NULL DEFAULT 0,
    "winning_team" "Team",
    "total_rounds" INTEGER NOT NULL DEFAULT 0,
    "duration_sec" INTEGER NOT NULL DEFAULT 0,
    "started_at" TIMESTAMP(3) NOT NULL,
    "ended_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "match_history_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "match_players" (
    "id" UUID NOT NULL,
    "match_id" UUID NOT NULL,
    "player_id" UUID NOT NULL,
    "team" "Team" NOT NULL,
    "result" "MatchResult" NOT NULL,
    "kills" INTEGER NOT NULL DEFAULT 0,
    "deaths" INTEGER NOT NULL DEFAULT 0,
    "assists" INTEGER NOT NULL DEFAULT 0,
    "headshots" INTEGER NOT NULL DEFAULT 0,
    "mvps" INTEGER NOT NULL DEFAULT 0,
    "score" INTEGER NOT NULL DEFAULT 0,
    "damage" INTEGER NOT NULL DEFAULT 0,
    "mmr_change" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "match_players_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "rounds" (
    "id" UUID NOT NULL,
    "match_id" UUID NOT NULL,
    "round_number" INTEGER NOT NULL,
    "winningTeam" "Team" NOT NULL,
    "end_reason" "RoundEndReason" NOT NULL,
    "duration_sec" INTEGER NOT NULL DEFAULT 0,
    "bomb_planted" BOOLEAN NOT NULL DEFAULT false,
    "mvp_player_id" UUID,
    "score_team_a" INTEGER NOT NULL DEFAULT 0,
    "score_team_b" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "rounds_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "clans" (
    "id" UUID NOT NULL,
    "name" VARCHAR(48) NOT NULL,
    "tag" VARCHAR(8) NOT NULL,
    "description" VARCHAR(1024),
    "logo_url" VARCHAR(512),
    "banner_url" VARCHAR(512),
    "owner_id" UUID,
    "level" INTEGER NOT NULL DEFAULT 1,
    "experience" BIGINT NOT NULL DEFAULT 0,
    "coins" BIGINT NOT NULL DEFAULT 0,
    "max_members" INTEGER NOT NULL DEFAULT 50,
    "is_public" BOOLEAN NOT NULL DEFAULT true,
    "is_verified" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "clans_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "clan_members" (
    "id" UUID NOT NULL,
    "clan_id" UUID NOT NULL,
    "player_id" UUID NOT NULL,
    "role" "ClanRole" NOT NULL DEFAULT 'MEMBER',
    "status" "ClanMemberStatus" NOT NULL DEFAULT 'ACTIVE',
    "contributed_coins" BIGINT NOT NULL DEFAULT 0,
    "joined_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "clan_members_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "coins" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "balance" BIGINT NOT NULL DEFAULT 0,
    "locked_balance" BIGINT NOT NULL DEFAULT 0,
    "lifetime_earned" BIGINT NOT NULL DEFAULT 0,
    "lifetime_spent" BIGINT NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "coins_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "transactions" (
    "id" UUID NOT NULL,
    "wallet_id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "type" "TransactionType" NOT NULL,
    "status" "TransactionStatus" NOT NULL DEFAULT 'COMPLETED',
    "amount" BIGINT NOT NULL,
    "balance_before" BIGINT NOT NULL,
    "balance_after" BIGINT NOT NULL,
    "reference_type" VARCHAR(48),
    "reference_id" UUID,
    "description" VARCHAR(255),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "transactions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "items" (
    "id" UUID NOT NULL,
    "slug" VARCHAR(96) NOT NULL,
    "name" VARCHAR(96) NOT NULL,
    "description" VARCHAR(1024),
    "category" "ItemCategory" NOT NULL,
    "rarity" "ItemRarity" NOT NULL DEFAULT 'CONSUMER',
    "quality" "ItemQuality" NOT NULL DEFAULT 'NOT_PAINTED',
    "image_url" VARCHAR(512),
    "weapon_type" VARCHAR(48),
    "skin_name" VARCHAR(96),
    "base_price" BIGINT NOT NULL DEFAULT 0,
    "is_tradable" BOOLEAN NOT NULL DEFAULT true,
    "is_marketable" BOOLEAN NOT NULL DEFAULT true,
    "is_stattrak" BOOLEAN NOT NULL DEFAULT false,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "inventory" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "item_id" UUID NOT NULL,
    "quantity" INTEGER NOT NULL DEFAULT 1,
    "is_equipped" BOOLEAN NOT NULL DEFAULT false,
    "is_locked" BOOLEAN NOT NULL DEFAULT false,
    "float_value" DECIMAL(8,6),
    "acquired_via" VARCHAR(32),
    "acquired_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "inventory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "market" (
    "id" UUID NOT NULL,
    "seller_id" UUID NOT NULL,
    "buyer_id" UUID,
    "item_id" UUID NOT NULL,
    "inventory_id" UUID,
    "price" BIGINT NOT NULL,
    "fee_pct" DECIMAL(5,2) NOT NULL DEFAULT 5,
    "status" "MarketListingStatus" NOT NULL DEFAULT 'ACTIVE',
    "listed_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "sold_at" TIMESTAMP(3),
    "expires_at" TIMESTAMP(3),
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "market_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "purchases" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "item_id" UUID,
    "product_type" VARCHAR(32) NOT NULL,
    "quantity" INTEGER NOT NULL DEFAULT 1,
    "unit_price" BIGINT NOT NULL,
    "total_price" BIGINT NOT NULL,
    "currency" VARCHAR(16) NOT NULL DEFAULT 'COINS',
    "payment_method" "PaymentMethod" NOT NULL DEFAULT 'COINS',
    "status" "PurchaseStatus" NOT NULL DEFAULT 'PENDING',
    "external_ref" VARCHAR(128),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completed_at" TIMESTAMP(3),

    CONSTRAINT "purchases_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "vip" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "tier" "VipTier" NOT NULL DEFAULT 'BRONZE',
    "status" "VipStatus" NOT NULL DEFAULT 'ACTIVE',
    "auto_renew" BOOLEAN NOT NULL DEFAULT false,
    "started_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "cancelled_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "vip_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "achievements" (
    "id" UUID NOT NULL,
    "slug" VARCHAR(64) NOT NULL,
    "name" VARCHAR(96) NOT NULL,
    "description" VARCHAR(512) NOT NULL,
    "category" "AchievementCategory" NOT NULL,
    "icon_url" VARCHAR(512),
    "points" INTEGER NOT NULL DEFAULT 0,
    "target_value" INTEGER NOT NULL DEFAULT 1,
    "reward_type" "RewardType",
    "reward_value" BIGINT,
    "is_secret" BOOLEAN NOT NULL DEFAULT false,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "achievements_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "player_achievements" (
    "id" UUID NOT NULL,
    "player_id" UUID NOT NULL,
    "achievement_id" UUID NOT NULL,
    "status" "ProgressStatus" NOT NULL DEFAULT 'IN_PROGRESS',
    "progress" INTEGER NOT NULL DEFAULT 0,
    "unlocked_at" TIMESTAMP(3),
    "claimed_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "player_achievements_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "battle_pass" (
    "id" UUID NOT NULL,
    "name" VARCHAR(96) NOT NULL,
    "season" INTEGER NOT NULL,
    "description" VARCHAR(1024),
    "banner_url" VARCHAR(512),
    "price_coins" BIGINT NOT NULL DEFAULT 0,
    "max_level" INTEGER NOT NULL DEFAULT 100,
    "xp_per_level" INTEGER NOT NULL DEFAULT 1000,
    "is_active" BOOLEAN NOT NULL DEFAULT false,
    "starts_at" TIMESTAMP(3) NOT NULL,
    "ends_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "battle_pass_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "battle_pass_levels" (
    "id" UUID NOT NULL,
    "battle_pass_id" UUID NOT NULL,
    "level" INTEGER NOT NULL,
    "xp_required" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "battle_pass_levels_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "battle_pass_rewards" (
    "id" UUID NOT NULL,
    "level_id" UUID NOT NULL,
    "is_premium" BOOLEAN NOT NULL DEFAULT false,
    "rewardType" "RewardType" NOT NULL,
    "reward_value" BIGINT NOT NULL DEFAULT 0,
    "item_id" UUID,
    "quantity" INTEGER NOT NULL DEFAULT 1,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "battle_pass_rewards_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "battle_pass_progress" (
    "id" UUID NOT NULL,
    "battle_pass_id" UUID NOT NULL,
    "player_id" UUID NOT NULL,
    "current_level" INTEGER NOT NULL DEFAULT 0,
    "current_xp" INTEGER NOT NULL DEFAULT 0,
    "is_premium" BOOLEAN NOT NULL DEFAULT false,
    "claimed_levels" INTEGER[] DEFAULT ARRAY[]::INTEGER[],
    "purchased_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "battle_pass_progress_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "missions" (
    "id" UUID NOT NULL,
    "slug" VARCHAR(64) NOT NULL,
    "name" VARCHAR(96) NOT NULL,
    "description" VARCHAR(512) NOT NULL,
    "type" "MissionType" NOT NULL DEFAULT 'DAILY',
    "target_value" INTEGER NOT NULL DEFAULT 1,
    "metric" VARCHAR(48) NOT NULL,
    "reward_type" "RewardType" NOT NULL DEFAULT 'COIN',
    "reward_value" BIGINT NOT NULL DEFAULT 0,
    "battle_pass_xp" INTEGER NOT NULL DEFAULT 0,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "starts_at" TIMESTAMP(3),
    "ends_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "missions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "mission_progress" (
    "id" UUID NOT NULL,
    "mission_id" UUID NOT NULL,
    "player_id" UUID NOT NULL,
    "status" "ProgressStatus" NOT NULL DEFAULT 'NOT_STARTED',
    "progress" INTEGER NOT NULL DEFAULT 0,
    "completed_at" TIMESTAMP(3),
    "claimed_at" TIMESTAMP(3),
    "reset_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "mission_progress_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cases" (
    "id" UUID NOT NULL,
    "slug" VARCHAR(64) NOT NULL,
    "name" VARCHAR(96) NOT NULL,
    "description" VARCHAR(1024),
    "image_url" VARCHAR(512),
    "price_coins" BIGINT NOT NULL DEFAULT 0,
    "key_required" BOOLEAN NOT NULL DEFAULT false,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cases_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "case_rewards" (
    "id" UUID NOT NULL,
    "case_id" UUID NOT NULL,
    "item_id" UUID,
    "reward_type" "RewardType" NOT NULL DEFAULT 'ITEM',
    "reward_value" BIGINT NOT NULL DEFAULT 0,
    "rarity" "ItemRarity" NOT NULL DEFAULT 'CONSUMER',
    "drop_chance" DECIMAL(7,4) NOT NULL,
    "is_win_record" BOOLEAN NOT NULL DEFAULT false,
    "won_by_player_id" UUID,
    "won_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "case_rewards_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "news" (
    "id" UUID NOT NULL,
    "slug" VARCHAR(160) NOT NULL,
    "title" VARCHAR(200) NOT NULL,
    "excerpt" VARCHAR(512),
    "content" TEXT NOT NULL,
    "cover_url" VARCHAR(512),
    "author_id" UUID,
    "status" "ContentStatus" NOT NULL DEFAULT 'DRAFT',
    "is_pinned" BOOLEAN NOT NULL DEFAULT false,
    "view_count" INTEGER NOT NULL DEFAULT 0,
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "published_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "news_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "comments" (
    "id" UUID NOT NULL,
    "author_id" UUID NOT NULL,
    "target_type" "CommentableType" NOT NULL,
    "target_id" UUID NOT NULL,
    "news_id" UUID,
    "parent_id" UUID,
    "content" VARCHAR(2048) NOT NULL,
    "like_count" INTEGER NOT NULL DEFAULT 0,
    "is_edited" BOOLEAN NOT NULL DEFAULT false,
    "is_deleted" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "comments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "forum_categories" (
    "id" UUID NOT NULL,
    "slug" VARCHAR(96) NOT NULL,
    "name" VARCHAR(96) NOT NULL,
    "description" VARCHAR(512),
    "icon_url" VARCHAR(512),
    "position" INTEGER NOT NULL DEFAULT 0,
    "parent_id" UUID,
    "is_locked" BOOLEAN NOT NULL DEFAULT false,
    "topic_count" INTEGER NOT NULL DEFAULT 0,
    "post_count" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "forum_categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "forum_topics" (
    "id" UUID NOT NULL,
    "category_id" UUID NOT NULL,
    "author_id" UUID NOT NULL,
    "slug" VARCHAR(200) NOT NULL,
    "title" VARCHAR(200) NOT NULL,
    "is_pinned" BOOLEAN NOT NULL DEFAULT false,
    "is_locked" BOOLEAN NOT NULL DEFAULT false,
    "view_count" INTEGER NOT NULL DEFAULT 0,
    "post_count" INTEGER NOT NULL DEFAULT 0,
    "last_post_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "forum_topics_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "forum_posts" (
    "id" UUID NOT NULL,
    "topic_id" UUID NOT NULL,
    "author_id" UUID NOT NULL,
    "parent_id" UUID,
    "content" TEXT NOT NULL,
    "like_count" INTEGER NOT NULL DEFAULT 0,
    "is_edited" BOOLEAN NOT NULL DEFAULT false,
    "is_deleted" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "forum_posts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "gallery" (
    "id" UUID NOT NULL,
    "uploader_id" UUID,
    "title" VARCHAR(160) NOT NULL,
    "description" VARCHAR(512),
    "image_url" VARCHAR(512) NOT NULL,
    "thumbnail_url" VARCHAR(512),
    "type" VARCHAR(16) NOT NULL DEFAULT 'image',
    "status" "ContentStatus" NOT NULL DEFAULT 'PUBLISHED',
    "view_count" INTEGER NOT NULL DEFAULT 0,
    "like_count" INTEGER NOT NULL DEFAULT 0,
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "gallery_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "events" (
    "id" UUID NOT NULL,
    "slug" VARCHAR(160) NOT NULL,
    "title" VARCHAR(200) NOT NULL,
    "description" TEXT,
    "banner_url" VARCHAR(512),
    "organizer_id" UUID,
    "status" "EventStatus" NOT NULL DEFAULT 'SCHEDULED',
    "location" VARCHAR(128),
    "max_participants" INTEGER,
    "prize_pool" BIGINT NOT NULL DEFAULT 0,
    "starts_at" TIMESTAMP(3) NOT NULL,
    "ends_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "events_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "notifications" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "type" "NotificationType" NOT NULL,
    "title" VARCHAR(160) NOT NULL,
    "message" VARCHAR(1024) NOT NULL,
    "link_url" VARCHAR(512),
    "metadata" JSONB,
    "is_read" BOOLEAN NOT NULL DEFAULT false,
    "read_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "notifications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "reports" (
    "id" UUID NOT NULL,
    "reporter_id" UUID NOT NULL,
    "reported_user_id" UUID,
    "reason" "ReportReason" NOT NULL,
    "status" "ReportStatus" NOT NULL DEFAULT 'OPEN',
    "target_type" VARCHAR(32) NOT NULL,
    "target_id" UUID,
    "description" VARCHAR(2048) NOT NULL,
    "evidence_urls" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "handled_by_id" UUID,
    "resolution" VARCHAR(1024),
    "resolved_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "reports_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "bans" (
    "id" UUID NOT NULL,
    "user_id" UUID,
    "player_id" UUID,
    "issued_by_id" UUID,
    "type" "BanType" NOT NULL DEFAULT 'GAME',
    "status" "BanStatus" NOT NULL DEFAULT 'ACTIVE',
    "reason" VARCHAR(512) NOT NULL,
    "evidence_url" VARCHAR(512),
    "is_permanent" BOOLEAN NOT NULL DEFAULT false,
    "starts_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expires_at" TIMESTAMP(3),
    "revoked_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "bans_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "server_status" (
    "id" UUID NOT NULL,
    "name" VARCHAR(96) NOT NULL,
    "ip_address" VARCHAR(45) NOT NULL,
    "port" INTEGER NOT NULL,
    "region" VARCHAR(32) NOT NULL,
    "map_name" VARCHAR(48),
    "game_mode" "MatchMode",
    "state" "ServerState" NOT NULL DEFAULT 'OFFLINE',
    "current_players" INTEGER NOT NULL DEFAULT 0,
    "max_players" INTEGER NOT NULL DEFAULT 10,
    "tick_rate" INTEGER NOT NULL DEFAULT 64,
    "is_vip_only" BOOLEAN NOT NULL DEFAULT false,
    "last_heartbeat" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "server_status_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ai_analysis" (
    "id" UUID NOT NULL,
    "type" "AiAnalysisType" NOT NULL,
    "status" "AiAnalysisStatus" NOT NULL DEFAULT 'QUEUED',
    "player_id" UUID,
    "match_id" UUID,
    "model" VARCHAR(64),
    "confidence" DECIMAL(5,2),
    "flagged" BOOLEAN NOT NULL DEFAULT false,
    "summary" VARCHAR(2048),
    "result" JSONB,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completed_at" TIMESTAMP(3),

    CONSTRAINT "ai_analysis_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_username_key" ON "users"("username");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "users_status_idx" ON "users"("status");

-- CreateIndex
CREATE INDEX "users_auth_provider_idx" ON "users"("auth_provider");

-- CreateIndex
CREATE INDEX "users_created_at_idx" ON "users"("created_at");

-- CreateIndex
CREATE UNIQUE INDEX "roles_name_key" ON "roles"("name");

-- CreateIndex
CREATE INDEX "roles_priority_idx" ON "roles"("priority");

-- CreateIndex
CREATE UNIQUE INDEX "permissions_key_key" ON "permissions"("key");

-- CreateIndex
CREATE INDEX "permissions_resource_idx" ON "permissions"("resource");

-- CreateIndex
CREATE UNIQUE INDEX "permissions_resource_action_key" ON "permissions"("resource", "action");

-- CreateIndex
CREATE INDEX "user_roles_role_id_idx" ON "user_roles"("role_id");

-- CreateIndex
CREATE INDEX "role_permissions_permission_id_idx" ON "role_permissions"("permission_id");

-- CreateIndex
CREATE UNIQUE INDEX "steam_accounts_user_id_key" ON "steam_accounts"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "steam_accounts_steam_id_64_key" ON "steam_accounts"("steam_id_64");

-- CreateIndex
CREATE INDEX "steam_accounts_steam_id_64_idx" ON "steam_accounts"("steam_id_64");

-- CreateIndex
CREATE UNIQUE INDEX "discord_accounts_user_id_key" ON "discord_accounts"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "discord_accounts_discord_id_key" ON "discord_accounts"("discord_id");

-- CreateIndex
CREATE INDEX "discord_accounts_discord_id_idx" ON "discord_accounts"("discord_id");

-- CreateIndex
CREATE UNIQUE INDEX "players_user_id_key" ON "players"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "players_nickname_key" ON "players"("nickname");

-- CreateIndex
CREATE INDEX "players_clan_id_idx" ON "players"("clan_id");

-- CreateIndex
CREATE INDEX "players_level_idx" ON "players"("level");

-- CreateIndex
CREATE INDEX "players_rank_points_idx" ON "players"("rank_points");

-- CreateIndex
CREATE INDEX "players_is_online_idx" ON "players"("is_online");

-- CreateIndex
CREATE UNIQUE INDEX "statistics_player_id_key" ON "statistics"("player_id");

-- CreateIndex
CREATE INDEX "statistics_kills_idx" ON "statistics"("kills");

-- CreateIndex
CREATE INDEX "statistics_kd_ratio_idx" ON "statistics"("kd_ratio");

-- CreateIndex
CREATE UNIQUE INDEX "match_history_match_code_key" ON "match_history"("match_code");

-- CreateIndex
CREATE INDEX "match_history_mode_idx" ON "match_history"("mode");

-- CreateIndex
CREATE INDEX "match_history_map_name_idx" ON "match_history"("map_name");

-- CreateIndex
CREATE INDEX "match_history_started_at_idx" ON "match_history"("started_at");

-- CreateIndex
CREATE INDEX "match_history_server_id_idx" ON "match_history"("server_id");

-- CreateIndex
CREATE INDEX "match_players_player_id_idx" ON "match_players"("player_id");

-- CreateIndex
CREATE INDEX "match_players_team_idx" ON "match_players"("team");

-- CreateIndex
CREATE UNIQUE INDEX "match_players_match_id_player_id_key" ON "match_players"("match_id", "player_id");

-- CreateIndex
CREATE INDEX "rounds_mvp_player_id_idx" ON "rounds"("mvp_player_id");

-- CreateIndex
CREATE UNIQUE INDEX "rounds_match_id_round_number_key" ON "rounds"("match_id", "round_number");

-- CreateIndex
CREATE UNIQUE INDEX "clans_name_key" ON "clans"("name");

-- CreateIndex
CREATE UNIQUE INDEX "clans_tag_key" ON "clans"("tag");

-- CreateIndex
CREATE INDEX "clans_owner_id_idx" ON "clans"("owner_id");

-- CreateIndex
CREATE INDEX "clans_level_idx" ON "clans"("level");

-- CreateIndex
CREATE UNIQUE INDEX "clan_members_player_id_key" ON "clan_members"("player_id");

-- CreateIndex
CREATE INDEX "clan_members_clan_id_idx" ON "clan_members"("clan_id");

-- CreateIndex
CREATE INDEX "clan_members_role_idx" ON "clan_members"("role");

-- CreateIndex
CREATE UNIQUE INDEX "clan_members_clan_id_player_id_key" ON "clan_members"("clan_id", "player_id");

-- CreateIndex
CREATE UNIQUE INDEX "coins_user_id_key" ON "coins"("user_id");

-- CreateIndex
CREATE INDEX "transactions_wallet_id_idx" ON "transactions"("wallet_id");

-- CreateIndex
CREATE INDEX "transactions_user_id_idx" ON "transactions"("user_id");

-- CreateIndex
CREATE INDEX "transactions_type_idx" ON "transactions"("type");

-- CreateIndex
CREATE INDEX "transactions_created_at_idx" ON "transactions"("created_at");

-- CreateIndex
CREATE INDEX "transactions_reference_type_reference_id_idx" ON "transactions"("reference_type", "reference_id");

-- CreateIndex
CREATE UNIQUE INDEX "items_slug_key" ON "items"("slug");

-- CreateIndex
CREATE INDEX "items_category_idx" ON "items"("category");

-- CreateIndex
CREATE INDEX "items_rarity_idx" ON "items"("rarity");

-- CreateIndex
CREATE INDEX "items_is_active_idx" ON "items"("is_active");

-- CreateIndex
CREATE INDEX "inventory_user_id_idx" ON "inventory"("user_id");

-- CreateIndex
CREATE INDEX "inventory_item_id_idx" ON "inventory"("item_id");

-- CreateIndex
CREATE INDEX "inventory_user_id_is_equipped_idx" ON "inventory"("user_id", "is_equipped");

-- CreateIndex
CREATE UNIQUE INDEX "market_inventory_id_key" ON "market"("inventory_id");

-- CreateIndex
CREATE INDEX "market_seller_id_idx" ON "market"("seller_id");

-- CreateIndex
CREATE INDEX "market_buyer_id_idx" ON "market"("buyer_id");

-- CreateIndex
CREATE INDEX "market_item_id_idx" ON "market"("item_id");

-- CreateIndex
CREATE INDEX "market_status_idx" ON "market"("status");

-- CreateIndex
CREATE INDEX "market_status_price_idx" ON "market"("status", "price");

-- CreateIndex
CREATE INDEX "purchases_user_id_idx" ON "purchases"("user_id");

-- CreateIndex
CREATE INDEX "purchases_status_idx" ON "purchases"("status");

-- CreateIndex
CREATE INDEX "purchases_product_type_idx" ON "purchases"("product_type");

-- CreateIndex
CREATE INDEX "purchases_created_at_idx" ON "purchases"("created_at");

-- CreateIndex
CREATE UNIQUE INDEX "vip_user_id_key" ON "vip"("user_id");

-- CreateIndex
CREATE INDEX "vip_tier_idx" ON "vip"("tier");

-- CreateIndex
CREATE INDEX "vip_status_idx" ON "vip"("status");

-- CreateIndex
CREATE INDEX "vip_expires_at_idx" ON "vip"("expires_at");

-- CreateIndex
CREATE UNIQUE INDEX "achievements_slug_key" ON "achievements"("slug");

-- CreateIndex
CREATE INDEX "achievements_category_idx" ON "achievements"("category");

-- CreateIndex
CREATE INDEX "achievements_is_active_idx" ON "achievements"("is_active");

-- CreateIndex
CREATE INDEX "player_achievements_achievement_id_idx" ON "player_achievements"("achievement_id");

-- CreateIndex
CREATE INDEX "player_achievements_status_idx" ON "player_achievements"("status");

-- CreateIndex
CREATE UNIQUE INDEX "player_achievements_player_id_achievement_id_key" ON "player_achievements"("player_id", "achievement_id");

-- CreateIndex
CREATE UNIQUE INDEX "battle_pass_season_key" ON "battle_pass"("season");

-- CreateIndex
CREATE INDEX "battle_pass_is_active_idx" ON "battle_pass"("is_active");

-- CreateIndex
CREATE INDEX "battle_pass_starts_at_ends_at_idx" ON "battle_pass"("starts_at", "ends_at");

-- CreateIndex
CREATE INDEX "battle_pass_levels_battle_pass_id_idx" ON "battle_pass_levels"("battle_pass_id");

-- CreateIndex
CREATE UNIQUE INDEX "battle_pass_levels_battle_pass_id_level_key" ON "battle_pass_levels"("battle_pass_id", "level");

-- CreateIndex
CREATE INDEX "battle_pass_rewards_level_id_idx" ON "battle_pass_rewards"("level_id");

-- CreateIndex
CREATE INDEX "battle_pass_rewards_is_premium_idx" ON "battle_pass_rewards"("is_premium");

-- CreateIndex
CREATE INDEX "battle_pass_progress_player_id_idx" ON "battle_pass_progress"("player_id");

-- CreateIndex
CREATE UNIQUE INDEX "battle_pass_progress_battle_pass_id_player_id_key" ON "battle_pass_progress"("battle_pass_id", "player_id");

-- CreateIndex
CREATE UNIQUE INDEX "missions_slug_key" ON "missions"("slug");

-- CreateIndex
CREATE INDEX "missions_type_idx" ON "missions"("type");

-- CreateIndex
CREATE INDEX "missions_is_active_idx" ON "missions"("is_active");

-- CreateIndex
CREATE INDEX "mission_progress_player_id_idx" ON "mission_progress"("player_id");

-- CreateIndex
CREATE INDEX "mission_progress_status_idx" ON "mission_progress"("status");

-- CreateIndex
CREATE UNIQUE INDEX "mission_progress_mission_id_player_id_key" ON "mission_progress"("mission_id", "player_id");

-- CreateIndex
CREATE UNIQUE INDEX "cases_slug_key" ON "cases"("slug");

-- CreateIndex
CREATE INDEX "cases_is_active_idx" ON "cases"("is_active");

-- CreateIndex
CREATE INDEX "case_rewards_case_id_idx" ON "case_rewards"("case_id");

-- CreateIndex
CREATE INDEX "case_rewards_item_id_idx" ON "case_rewards"("item_id");

-- CreateIndex
CREATE INDEX "case_rewards_won_by_player_id_idx" ON "case_rewards"("won_by_player_id");

-- CreateIndex
CREATE UNIQUE INDEX "news_slug_key" ON "news"("slug");

-- CreateIndex
CREATE INDEX "news_status_idx" ON "news"("status");

-- CreateIndex
CREATE INDEX "news_author_id_idx" ON "news"("author_id");

-- CreateIndex
CREATE INDEX "news_published_at_idx" ON "news"("published_at");

-- CreateIndex
CREATE INDEX "comments_author_id_idx" ON "comments"("author_id");

-- CreateIndex
CREATE INDEX "comments_target_type_target_id_idx" ON "comments"("target_type", "target_id");

-- CreateIndex
CREATE INDEX "comments_parent_id_idx" ON "comments"("parent_id");

-- CreateIndex
CREATE UNIQUE INDEX "forum_categories_slug_key" ON "forum_categories"("slug");

-- CreateIndex
CREATE INDEX "forum_categories_parent_id_idx" ON "forum_categories"("parent_id");

-- CreateIndex
CREATE INDEX "forum_categories_position_idx" ON "forum_categories"("position");

-- CreateIndex
CREATE UNIQUE INDEX "forum_topics_slug_key" ON "forum_topics"("slug");

-- CreateIndex
CREATE INDEX "forum_topics_category_id_idx" ON "forum_topics"("category_id");

-- CreateIndex
CREATE INDEX "forum_topics_author_id_idx" ON "forum_topics"("author_id");

-- CreateIndex
CREATE INDEX "forum_topics_last_post_at_idx" ON "forum_topics"("last_post_at");

-- CreateIndex
CREATE INDEX "forum_posts_topic_id_idx" ON "forum_posts"("topic_id");

-- CreateIndex
CREATE INDEX "forum_posts_author_id_idx" ON "forum_posts"("author_id");

-- CreateIndex
CREATE INDEX "forum_posts_parent_id_idx" ON "forum_posts"("parent_id");

-- CreateIndex
CREATE INDEX "gallery_uploader_id_idx" ON "gallery"("uploader_id");

-- CreateIndex
CREATE INDEX "gallery_status_idx" ON "gallery"("status");

-- CreateIndex
CREATE UNIQUE INDEX "events_slug_key" ON "events"("slug");

-- CreateIndex
CREATE INDEX "events_status_idx" ON "events"("status");

-- CreateIndex
CREATE INDEX "events_organizer_id_idx" ON "events"("organizer_id");

-- CreateIndex
CREATE INDEX "events_starts_at_idx" ON "events"("starts_at");

-- CreateIndex
CREATE INDEX "notifications_user_id_idx" ON "notifications"("user_id");

-- CreateIndex
CREATE INDEX "notifications_user_id_is_read_idx" ON "notifications"("user_id", "is_read");

-- CreateIndex
CREATE INDEX "notifications_type_idx" ON "notifications"("type");

-- CreateIndex
CREATE INDEX "notifications_created_at_idx" ON "notifications"("created_at");

-- CreateIndex
CREATE INDEX "reports_reporter_id_idx" ON "reports"("reporter_id");

-- CreateIndex
CREATE INDEX "reports_reported_user_id_idx" ON "reports"("reported_user_id");

-- CreateIndex
CREATE INDEX "reports_status_idx" ON "reports"("status");

-- CreateIndex
CREATE INDEX "reports_reason_idx" ON "reports"("reason");

-- CreateIndex
CREATE INDEX "bans_user_id_idx" ON "bans"("user_id");

-- CreateIndex
CREATE INDEX "bans_player_id_idx" ON "bans"("player_id");

-- CreateIndex
CREATE INDEX "bans_status_idx" ON "bans"("status");

-- CreateIndex
CREATE INDEX "bans_type_idx" ON "bans"("type");

-- CreateIndex
CREATE INDEX "server_status_state_idx" ON "server_status"("state");

-- CreateIndex
CREATE INDEX "server_status_region_idx" ON "server_status"("region");

-- CreateIndex
CREATE UNIQUE INDEX "server_status_ip_address_port_key" ON "server_status"("ip_address", "port");

-- CreateIndex
CREATE INDEX "ai_analysis_type_idx" ON "ai_analysis"("type");

-- CreateIndex
CREATE INDEX "ai_analysis_status_idx" ON "ai_analysis"("status");

-- CreateIndex
CREATE INDEX "ai_analysis_player_id_idx" ON "ai_analysis"("player_id");

-- CreateIndex
CREATE INDEX "ai_analysis_match_id_idx" ON "ai_analysis"("match_id");

-- CreateIndex
CREATE INDEX "ai_analysis_flagged_idx" ON "ai_analysis"("flagged");

-- AddForeignKey
ALTER TABLE "user_roles" ADD CONSTRAINT "user_roles_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_roles" ADD CONSTRAINT "user_roles_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "roles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "role_permissions" ADD CONSTRAINT "role_permissions_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "roles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "role_permissions" ADD CONSTRAINT "role_permissions_permission_id_fkey" FOREIGN KEY ("permission_id") REFERENCES "permissions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "steam_accounts" ADD CONSTRAINT "steam_accounts_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "discord_accounts" ADD CONSTRAINT "discord_accounts_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "players" ADD CONSTRAINT "players_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "players" ADD CONSTRAINT "players_clan_id_fkey" FOREIGN KEY ("clan_id") REFERENCES "clans"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "statistics" ADD CONSTRAINT "statistics_player_id_fkey" FOREIGN KEY ("player_id") REFERENCES "players"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "match_history" ADD CONSTRAINT "match_history_server_id_fkey" FOREIGN KEY ("server_id") REFERENCES "server_status"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "match_players" ADD CONSTRAINT "match_players_match_id_fkey" FOREIGN KEY ("match_id") REFERENCES "match_history"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "match_players" ADD CONSTRAINT "match_players_player_id_fkey" FOREIGN KEY ("player_id") REFERENCES "players"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rounds" ADD CONSTRAINT "rounds_match_id_fkey" FOREIGN KEY ("match_id") REFERENCES "match_history"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rounds" ADD CONSTRAINT "rounds_mvp_player_id_fkey" FOREIGN KEY ("mvp_player_id") REFERENCES "players"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "clan_members" ADD CONSTRAINT "clan_members_clan_id_fkey" FOREIGN KEY ("clan_id") REFERENCES "clans"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "clan_members" ADD CONSTRAINT "clan_members_player_id_fkey" FOREIGN KEY ("player_id") REFERENCES "players"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "coins" ADD CONSTRAINT "coins_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transactions" ADD CONSTRAINT "transactions_wallet_id_fkey" FOREIGN KEY ("wallet_id") REFERENCES "coins"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transactions" ADD CONSTRAINT "transactions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inventory" ADD CONSTRAINT "inventory_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inventory" ADD CONSTRAINT "inventory_item_id_fkey" FOREIGN KEY ("item_id") REFERENCES "items"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "market" ADD CONSTRAINT "market_seller_id_fkey" FOREIGN KEY ("seller_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "market" ADD CONSTRAINT "market_buyer_id_fkey" FOREIGN KEY ("buyer_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "market" ADD CONSTRAINT "market_item_id_fkey" FOREIGN KEY ("item_id") REFERENCES "items"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "market" ADD CONSTRAINT "market_inventory_id_fkey" FOREIGN KEY ("inventory_id") REFERENCES "inventory"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchases" ADD CONSTRAINT "purchases_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchases" ADD CONSTRAINT "purchases_item_id_fkey" FOREIGN KEY ("item_id") REFERENCES "items"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "vip" ADD CONSTRAINT "vip_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "player_achievements" ADD CONSTRAINT "player_achievements_player_id_fkey" FOREIGN KEY ("player_id") REFERENCES "players"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "player_achievements" ADD CONSTRAINT "player_achievements_achievement_id_fkey" FOREIGN KEY ("achievement_id") REFERENCES "achievements"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "battle_pass_levels" ADD CONSTRAINT "battle_pass_levels_battle_pass_id_fkey" FOREIGN KEY ("battle_pass_id") REFERENCES "battle_pass"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "battle_pass_rewards" ADD CONSTRAINT "battle_pass_rewards_level_id_fkey" FOREIGN KEY ("level_id") REFERENCES "battle_pass_levels"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "battle_pass_progress" ADD CONSTRAINT "battle_pass_progress_battle_pass_id_fkey" FOREIGN KEY ("battle_pass_id") REFERENCES "battle_pass"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "battle_pass_progress" ADD CONSTRAINT "battle_pass_progress_player_id_fkey" FOREIGN KEY ("player_id") REFERENCES "players"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mission_progress" ADD CONSTRAINT "mission_progress_mission_id_fkey" FOREIGN KEY ("mission_id") REFERENCES "missions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mission_progress" ADD CONSTRAINT "mission_progress_player_id_fkey" FOREIGN KEY ("player_id") REFERENCES "players"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "case_rewards" ADD CONSTRAINT "case_rewards_case_id_fkey" FOREIGN KEY ("case_id") REFERENCES "cases"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "case_rewards" ADD CONSTRAINT "case_rewards_item_id_fkey" FOREIGN KEY ("item_id") REFERENCES "items"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "case_rewards" ADD CONSTRAINT "case_rewards_won_by_player_id_fkey" FOREIGN KEY ("won_by_player_id") REFERENCES "players"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "news" ADD CONSTRAINT "news_author_id_fkey" FOREIGN KEY ("author_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_author_id_fkey" FOREIGN KEY ("author_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_news_id_fkey" FOREIGN KEY ("news_id") REFERENCES "news"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "comments"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "forum_categories" ADD CONSTRAINT "forum_categories_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "forum_categories"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "forum_topics" ADD CONSTRAINT "forum_topics_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "forum_categories"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "forum_topics" ADD CONSTRAINT "forum_topics_author_id_fkey" FOREIGN KEY ("author_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "forum_posts" ADD CONSTRAINT "forum_posts_topic_id_fkey" FOREIGN KEY ("topic_id") REFERENCES "forum_topics"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "forum_posts" ADD CONSTRAINT "forum_posts_author_id_fkey" FOREIGN KEY ("author_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "forum_posts" ADD CONSTRAINT "forum_posts_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "forum_posts"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gallery" ADD CONSTRAINT "gallery_uploader_id_fkey" FOREIGN KEY ("uploader_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "events" ADD CONSTRAINT "events_organizer_id_fkey" FOREIGN KEY ("organizer_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reports" ADD CONSTRAINT "reports_reporter_id_fkey" FOREIGN KEY ("reporter_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reports" ADD CONSTRAINT "reports_reported_user_id_fkey" FOREIGN KEY ("reported_user_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bans" ADD CONSTRAINT "bans_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bans" ADD CONSTRAINT "bans_player_id_fkey" FOREIGN KEY ("player_id") REFERENCES "players"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bans" ADD CONSTRAINT "bans_issued_by_id_fkey" FOREIGN KEY ("issued_by_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ai_analysis" ADD CONSTRAINT "ai_analysis_player_id_fkey" FOREIGN KEY ("player_id") REFERENCES "players"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ai_analysis" ADD CONSTRAINT "ai_analysis_match_id_fkey" FOREIGN KEY ("match_id") REFERENCES "match_history"("id") ON DELETE SET NULL ON UPDATE CASCADE;

