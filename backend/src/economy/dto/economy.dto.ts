import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { TransactionType } from '@prisma/client';

/** Positive integer amount, as a string to preserve int64 precision. */
const AMOUNT_REGEX = /^\d+$/;
/** Signed integer amount (admin adjust can be negative). */
const SIGNED_AMOUNT_REGEX = /^-?\d+$/;
/** Discord snowflake id. */
const SNOWFLAKE_REGEX = /^\d{17,20}$/;

export class CreditWalletDto {
  @ApiProperty({ format: 'uuid', description: 'Target user id' })
  @IsUUID()
  userId!: string;

  @ApiProperty({ example: '5000', description: 'Positive coin amount to credit' })
  @Matches(AMOUNT_REGEX, { message: 'amount must be a positive integer string' })
  amount!: string;

  @ApiPropertyOptional({ example: 'Discord ödeme #1234' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;

  @ApiPropertyOptional({
    format: 'uuid',
    description: 'Payment/order id for idempotency (re-sends will not double-credit)',
  })
  @IsOptional()
  @IsUUID()
  referenceId?: string;
}

export class AdjustWalletDto {
  @ApiProperty({ format: 'uuid', description: 'Target user id' })
  @IsUUID()
  userId!: string;

  @ApiProperty({ example: '-250', description: 'Signed coin amount (negative debits)' })
  @Matches(SIGNED_AMOUNT_REGEX, { message: 'amount must be a signed integer string' })
  amount!: string;

  @ApiPropertyOptional({ example: 'Manuel düzeltme' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;
}

export class TopUpDto {
  @ApiProperty({ example: '123456789012345678', description: 'Discord user id (snowflake)' })
  @Matches(SNOWFLAKE_REGEX, { message: 'discordId must be a Discord snowflake' })
  discordId!: string;

  @ApiProperty({ example: '5000', description: 'Positive coin amount to credit' })
  @Matches(AMOUNT_REGEX, { message: 'amount must be a positive integer string' })
  amount!: string;

  @ApiPropertyOptional({
    format: 'uuid',
    description: 'Payment/order id for idempotency (re-sends will not double-credit)',
  })
  @IsOptional()
  @IsUUID()
  referenceId?: string;

  @ApiPropertyOptional({ example: 'Discord topup' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;
}

export class QueryTransactionsDto {
  @ApiPropertyOptional({ enum: TransactionType })
  @IsOptional()
  @IsEnum(TransactionType)
  type?: TransactionType;

  @ApiPropertyOptional({ default: 20, minimum: 1, maximum: 100 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit: number = 20;

  @ApiPropertyOptional({ default: 0, minimum: 0 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  offset: number = 0;
}
