import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  MatchMode,
  MatchResult,
  RoundEndReason,
  Team,
} from '@prisma/client';

/** Player profile, statistics & match domain entities. */

export class PlayerEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) userId!: string;
  @ApiProperty({ example: 'NoScopeNinja' }) nickname!: string;
  @ApiProperty({ example: 15 }) level!: number;
  @ApiProperty({ type: String, format: 'int64', example: '15000' }) experience!: string;
  @ApiPropertyOptional({ example: 'Gold Nova I' }) rankTier?: string | null;
  @ApiProperty({ example: 375 }) rankPoints!: number;
  @ApiPropertyOptional({ example: 'EU' }) region?: string | null;
  @ApiPropertyOptional({ example: 'TR' }) country?: string | null;
  @ApiProperty() isOnline!: boolean;
  @ApiPropertyOptional({ format: 'uuid' }) clanId?: string | null;
  @ApiProperty({ format: 'date-time' }) createdAt!: Date;
}

export class StatisticEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) playerId!: string;
  @ApiProperty({ type: String, format: 'int64' }) kills!: string;
  @ApiProperty({ type: String, format: 'int64' }) deaths!: string;
  @ApiProperty({ type: String, format: 'int64' }) assists!: string;
  @ApiProperty({ type: String, format: 'int64' }) headshots!: string;
  @ApiProperty() mvps!: number;
  @ApiProperty() matchesPlayed!: number;
  @ApiProperty() matchesWon!: number;
  @ApiProperty({ type: Number, example: 1.25, description: 'Kill/Death ratio' }) kdRatio!: number;
  @ApiProperty({ type: Number, example: 40.0 }) headshotPct!: number;
  @ApiProperty({ type: Number, example: 55.0 }) winRatePct!: number;
  @ApiProperty({ format: 'date-time' }) updatedAt!: Date;
}

export class MatchHistoryEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ example: 'SEED-MATCH-0001' }) matchCode!: string;
  @ApiProperty({ enum: MatchMode }) mode!: MatchMode;
  @ApiProperty({ example: 'de_dust2' }) mapName!: string;
  @ApiPropertyOptional({ format: 'uuid' }) serverId?: string | null;
  @ApiProperty({ example: 16 }) scoreTeamA!: number;
  @ApiProperty({ example: 12 }) scoreTeamB!: number;
  @ApiPropertyOptional({ enum: Team }) winningTeam?: Team | null;
  @ApiProperty() totalRounds!: number;
  @ApiProperty({ example: 2400 }) durationSec!: number;
  @ApiProperty({ format: 'date-time' }) startedAt!: Date;
  @ApiPropertyOptional({ format: 'date-time' }) endedAt?: Date | null;
}

export class MatchPlayerEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) matchId!: string;
  @ApiProperty({ format: 'uuid' }) playerId!: string;
  @ApiProperty({ enum: Team }) team!: Team;
  @ApiProperty({ enum: MatchResult }) result!: MatchResult;
  @ApiProperty() kills!: number;
  @ApiProperty() deaths!: number;
  @ApiProperty() assists!: number;
  @ApiProperty() mvps!: number;
  @ApiProperty() score!: number;
  @ApiProperty({ example: 25 }) mmrChange!: number;
}

export class RoundEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) matchId!: string;
  @ApiProperty({ example: 1 }) roundNumber!: number;
  @ApiProperty({ enum: Team }) winningTeam!: Team;
  @ApiProperty({ enum: RoundEndReason }) endReason!: RoundEndReason;
  @ApiProperty() durationSec!: number;
  @ApiProperty() bombPlanted!: boolean;
  @ApiPropertyOptional({ format: 'uuid' }) mvpPlayerId?: string | null;
}
