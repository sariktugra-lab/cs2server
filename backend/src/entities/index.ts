/**
 * Swagger entity barrel.
 * Re-exports all OpenAPI entity classes plus the Prisma-generated enums so
 * controllers/DTOs can import response shapes from a single place.
 */
export * from './identity.entity';
export * from './player.entity';
export * from './clan.entity';
export * from './economy.entity';
export * from './progression.entity';
export * from './community.entity';
export * from './system.entity';

// Prisma enums re-exported for use in DTOs / @ApiProperty({ enum }) decorators.
export {
  UserStatus,
  AuthProvider,
  Team,
  MatchResult,
  MatchMode,
  RoundEndReason,
  ClanRole,
  ClanMemberStatus,
  TransactionType,
  TransactionStatus,
  ItemRarity,
  ItemCategory,
  ItemQuality,
  MarketListingStatus,
  PurchaseStatus,
  PaymentMethod,
  VipTier,
  VipStatus,
  AchievementCategory,
  RewardType,
  MissionType,
  ProgressStatus,
  ContentStatus,
  CommentableType,
  ReportStatus,
  ReportReason,
  BanType,
  BanStatus,
  NotificationType,
  ServerState,
  EventStatus,
  AiAnalysisType,
  AiAnalysisStatus,
} from '@prisma/client';
