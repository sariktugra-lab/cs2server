import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  AchievementCategory,
  ItemRarity,
  MissionType,
  ProgressStatus,
  RewardType,
  VipStatus,
  VipTier,
} from '@prisma/client';

/** Progression domain: VIP, achievements, missions, battle pass, cases. */

export class VipEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) userId!: string;
  @ApiProperty({ enum: VipTier }) tier!: VipTier;
  @ApiProperty({ enum: VipStatus }) status!: VipStatus;
  @ApiProperty() autoRenew!: boolean;
  @ApiProperty({ format: 'date-time' }) startedAt!: Date;
  @ApiProperty({ format: 'date-time' }) expiresAt!: Date;
}

export class AchievementEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ example: 'headhunter' }) slug!: string;
  @ApiProperty({ example: 'Headhunter' }) name!: string;
  @ApiProperty() description!: string;
  @ApiProperty({ enum: AchievementCategory }) category!: AchievementCategory;
  @ApiPropertyOptional({ format: 'uri' }) iconUrl?: string | null;
  @ApiProperty({ example: 50 }) points!: number;
  @ApiProperty({ example: 1000 }) targetValue!: number;
  @ApiPropertyOptional({ enum: RewardType }) rewardType?: RewardType | null;
  @ApiProperty() isSecret!: boolean;
  @ApiProperty() isActive!: boolean;
}

export class PlayerAchievementEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) playerId!: string;
  @ApiProperty({ format: 'uuid' }) achievementId!: string;
  @ApiProperty({ enum: ProgressStatus }) status!: ProgressStatus;
  @ApiProperty({ example: 250 }) progress!: number;
  @ApiPropertyOptional({ format: 'date-time' }) unlockedAt?: Date | null;
}

export class BattlePassEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ example: 'Season 1: Ignition' }) name!: string;
  @ApiProperty({ example: 1 }) season!: number;
  @ApiPropertyOptional() description?: string | null;
  @ApiProperty({ type: String, format: 'int64' }) priceCoins!: string;
  @ApiProperty({ example: 100 }) maxLevel!: number;
  @ApiProperty({ example: 1000 }) xpPerLevel!: number;
  @ApiProperty() isActive!: boolean;
  @ApiProperty({ format: 'date-time' }) startsAt!: Date;
  @ApiProperty({ format: 'date-time' }) endsAt!: Date;
}

export class BattlePassLevelEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) battlePassId!: string;
  @ApiProperty({ example: 1 }) level!: number;
  @ApiProperty({ example: 1000 }) xpRequired!: number;
}

export class BattlePassRewardEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) levelId!: string;
  @ApiProperty({ description: 'Premium vs free track' }) isPremium!: boolean;
  @ApiProperty({ enum: RewardType }) rewardType!: RewardType;
  @ApiProperty({ type: String, format: 'int64' }) rewardValue!: string;
  @ApiPropertyOptional({ format: 'uuid' }) itemId?: string | null;
  @ApiProperty() quantity!: number;
}

export class BattlePassProgressEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) battlePassId!: string;
  @ApiProperty({ format: 'uuid' }) playerId!: string;
  @ApiProperty({ example: 7 }) currentLevel!: number;
  @ApiProperty({ example: 250 }) currentXp!: number;
  @ApiProperty() isPremium!: boolean;
  @ApiProperty({ type: [Number], example: [1, 2, 3] }) claimedLevels!: number[];
}

export class MissionEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ example: 'daily-kills' }) slug!: string;
  @ApiProperty({ example: 'Daily Frags' }) name!: string;
  @ApiProperty() description!: string;
  @ApiProperty({ enum: MissionType }) type!: MissionType;
  @ApiProperty({ example: 20 }) targetValue!: number;
  @ApiProperty({ example: 'kills' }) metric!: string;
  @ApiProperty({ enum: RewardType }) rewardType!: RewardType;
  @ApiProperty({ type: String, format: 'int64' }) rewardValue!: string;
  @ApiProperty({ example: 250 }) battlePassXp!: number;
  @ApiProperty() isActive!: boolean;
}

export class MissionProgressEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) missionId!: string;
  @ApiProperty({ format: 'uuid' }) playerId!: string;
  @ApiProperty({ enum: ProgressStatus }) status!: ProgressStatus;
  @ApiProperty({ example: 12 }) progress!: number;
  @ApiPropertyOptional({ format: 'date-time' }) completedAt?: Date | null;
}

export class CaseEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ example: 'phoenix-case' }) slug!: string;
  @ApiProperty({ example: 'Phoenix Case' }) name!: string;
  @ApiPropertyOptional() description?: string | null;
  @ApiProperty({ type: String, format: 'int64' }) priceCoins!: string;
  @ApiProperty() keyRequired!: boolean;
  @ApiProperty() isActive!: boolean;
}

export class CaseRewardEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) caseId!: string;
  @ApiPropertyOptional({ format: 'uuid' }) itemId?: string | null;
  @ApiProperty({ enum: RewardType }) rewardType!: RewardType;
  @ApiProperty({ enum: ItemRarity }) rarity!: ItemRarity;
  @ApiProperty({ type: Number, example: 3.2, description: 'Drop chance weight (0..100)' }) dropChance!: number;
  @ApiProperty({ description: 'True rows are actual opening records' }) isWinRecord!: boolean;
  @ApiPropertyOptional({ format: 'uuid' }) wonByPlayerId?: string | null;
}
