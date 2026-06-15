import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  AiAnalysisStatus,
  AiAnalysisType,
  BanStatus,
  BanType,
  MatchMode,
  NotificationType,
  ReportReason,
  ReportStatus,
  ServerState,
} from '@prisma/client';

/** Moderation & system domain: notifications, reports, bans, servers, AI. */

export class NotificationEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) userId!: string;
  @ApiProperty({ enum: NotificationType }) type!: NotificationType;
  @ApiProperty() title!: string;
  @ApiProperty() message!: string;
  @ApiPropertyOptional({ format: 'uri' }) linkUrl?: string | null;
  @ApiPropertyOptional({ type: 'object', additionalProperties: true }) metadata?: Record<string, unknown> | null;
  @ApiProperty() isRead!: boolean;
  @ApiProperty({ format: 'date-time' }) createdAt!: Date;
}

export class ReportEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) reporterId!: string;
  @ApiPropertyOptional({ format: 'uuid' }) reportedUserId?: string | null;
  @ApiProperty({ enum: ReportReason }) reason!: ReportReason;
  @ApiProperty({ enum: ReportStatus }) status!: ReportStatus;
  @ApiProperty({ example: 'user' }) targetType!: string;
  @ApiPropertyOptional({ format: 'uuid' }) targetId?: string | null;
  @ApiProperty() description!: string;
  @ApiProperty({ type: [String], format: 'uri' }) evidenceUrls!: string[];
  @ApiPropertyOptional({ format: 'date-time' }) resolvedAt?: Date | null;
}

export class BanEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiPropertyOptional({ format: 'uuid' }) userId?: string | null;
  @ApiPropertyOptional({ format: 'uuid' }) playerId?: string | null;
  @ApiPropertyOptional({ format: 'uuid' }) issuedById?: string | null;
  @ApiProperty({ enum: BanType }) type!: BanType;
  @ApiProperty({ enum: BanStatus }) status!: BanStatus;
  @ApiProperty() reason!: string;
  @ApiProperty() isPermanent!: boolean;
  @ApiProperty({ format: 'date-time' }) startsAt!: Date;
  @ApiPropertyOptional({ format: 'date-time' }) expiresAt?: Date | null;
}

export class ServerStatusEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ example: 'EU Competitive #1' }) name!: string;
  @ApiProperty({ example: '185.10.20.30' }) ipAddress!: string;
  @ApiProperty({ example: 27015 }) port!: number;
  @ApiProperty({ example: 'EU' }) region!: string;
  @ApiPropertyOptional({ example: 'de_dust2' }) mapName?: string | null;
  @ApiPropertyOptional({ enum: MatchMode }) gameMode?: MatchMode | null;
  @ApiProperty({ enum: ServerState }) state!: ServerState;
  @ApiProperty({ example: 8 }) currentPlayers!: number;
  @ApiProperty({ example: 10 }) maxPlayers!: number;
  @ApiProperty({ example: 128 }) tickRate!: number;
  @ApiProperty() isVipOnly!: boolean;
  @ApiPropertyOptional({ format: 'date-time' }) lastHeartbeat?: Date | null;
}

export class AiAnalysisEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ enum: AiAnalysisType }) type!: AiAnalysisType;
  @ApiProperty({ enum: AiAnalysisStatus }) status!: AiAnalysisStatus;
  @ApiPropertyOptional({ format: 'uuid' }) playerId?: string | null;
  @ApiPropertyOptional({ format: 'uuid' }) matchId?: string | null;
  @ApiPropertyOptional({ example: 'anticheat-v2' }) model?: string | null;
  @ApiPropertyOptional({ type: Number, example: 92.5, description: 'Confidence 0..100' }) confidence?: number | null;
  @ApiProperty() flagged!: boolean;
  @ApiPropertyOptional() summary?: string | null;
  @ApiPropertyOptional({ type: 'object', additionalProperties: true }) result?: Record<string, unknown> | null;
  @ApiProperty({ format: 'date-time' }) createdAt!: Date;
}
