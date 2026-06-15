import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ClanMemberStatus, ClanRole } from '@prisma/client';

/** Clan domain entities. */

export class ClanEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ example: 'CS2 Founders' }) name!: string;
  @ApiProperty({ example: 'CS2' }) tag!: string;
  @ApiPropertyOptional() description?: string | null;
  @ApiPropertyOptional({ format: 'uri' }) logoUrl?: string | null;
  @ApiPropertyOptional({ format: 'uuid' }) ownerId?: string | null;
  @ApiProperty({ example: 1 }) level!: number;
  @ApiProperty({ type: String, format: 'int64' }) experience!: string;
  @ApiProperty({ type: String, format: 'int64', description: 'Clan treasury' }) coins!: string;
  @ApiProperty({ example: 50 }) maxMembers!: number;
  @ApiProperty() isPublic!: boolean;
  @ApiProperty() isVerified!: boolean;
  @ApiProperty({ format: 'date-time' }) createdAt!: Date;
}

export class ClanMemberEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) clanId!: string;
  @ApiProperty({ format: 'uuid' }) playerId!: string;
  @ApiProperty({ enum: ClanRole }) role!: ClanRole;
  @ApiProperty({ enum: ClanMemberStatus }) status!: ClanMemberStatus;
  @ApiProperty({ type: String, format: 'int64' }) contributedCoins!: string;
  @ApiProperty({ format: 'date-time' }) joinedAt!: Date;
}
