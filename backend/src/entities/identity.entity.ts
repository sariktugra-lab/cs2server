import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AuthProvider, UserStatus } from '@prisma/client';

/**
 * Swagger / OpenAPI entity definitions for the Identity & Access domain.
 * These classes describe the shape of API responses (decoupled from Prisma
 * row types) so `@nestjs/swagger` can generate accurate documentation.
 * BigInt columns are represented as strings (see main.ts BigInt serializer).
 */

export class UserEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ example: 'admin' }) username!: string;
  @ApiProperty({ example: 'admin@cs2server.gg' }) email!: string;
  @ApiPropertyOptional({ example: 'Administrator' }) displayName?: string | null;
  @ApiPropertyOptional({ format: 'uri' }) avatarUrl?: string | null;
  @ApiProperty({ enum: UserStatus }) status!: UserStatus;
  @ApiProperty({ enum: AuthProvider }) authProvider!: AuthProvider;
  @ApiProperty() emailVerified!: boolean;
  @ApiProperty() twoFactorEnabled!: boolean;
  @ApiPropertyOptional({ format: 'date-time' }) lastLoginAt?: Date | null;
  @ApiProperty({ format: 'date-time' }) createdAt!: Date;
  @ApiProperty({ format: 'date-time' }) updatedAt!: Date;
}

export class RoleEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ example: 'ADMIN' }) name!: string;
  @ApiPropertyOptional() description?: string | null;
  @ApiProperty({ example: 100 }) priority!: number;
  @ApiProperty() isSystem!: boolean;
  @ApiProperty({ format: 'date-time' }) createdAt!: Date;
}

export class PermissionEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ example: 'user.ban' }) key!: string;
  @ApiProperty({ example: 'user' }) resource!: string;
  @ApiProperty({ example: 'ban' }) action!: string;
  @ApiPropertyOptional() description?: string | null;
}

export class UserRoleEntity {
  @ApiProperty({ format: 'uuid' }) userId!: string;
  @ApiProperty({ format: 'uuid' }) roleId!: string;
  @ApiProperty({ format: 'date-time' }) assignedAt!: Date;
}

export class RolePermissionEntity {
  @ApiProperty({ format: 'uuid' }) roleId!: string;
  @ApiProperty({ format: 'uuid' }) permissionId!: string;
  @ApiProperty({ format: 'date-time' }) grantedAt!: Date;
}

export class SteamAccountEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) userId!: string;
  @ApiProperty({ example: '76561198000000001' }) steamId64!: string;
  @ApiPropertyOptional({ format: 'uri' }) profileUrl?: string | null;
  @ApiPropertyOptional() personaName?: string | null;
  @ApiPropertyOptional({ example: 'TR' }) countryCode?: string | null;
  @ApiProperty() vacBanned!: boolean;
  @ApiProperty() tradeBanned!: boolean;
  @ApiProperty({ format: 'date-time' }) linkedAt!: Date;
}

export class DiscordAccountEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) userId!: string;
  @ApiProperty({ example: '100000000000000001' }) discordId!: string;
  @ApiProperty() username!: string;
  @ApiPropertyOptional() globalName?: string | null;
  @ApiProperty() isMember!: boolean;
  @ApiProperty({ format: 'date-time' }) linkedAt!: Date;
}
