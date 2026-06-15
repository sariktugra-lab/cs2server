import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ItemCategory,
  ItemQuality,
  ItemRarity,
  MarketListingStatus,
  PaymentMethod,
  PurchaseStatus,
  TransactionStatus,
  TransactionType,
} from '@prisma/client';

/** Economy domain: wallet, transactions, items, inventory, market, purchases. */

export class CoinEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) userId!: string;
  @ApiProperty({ type: String, format: 'int64', description: 'Spendable balance' }) balance!: string;
  @ApiProperty({ type: String, format: 'int64', description: 'Escrowed in market' }) lockedBalance!: string;
  @ApiProperty({ type: String, format: 'int64' }) lifetimeEarned!: string;
  @ApiProperty({ type: String, format: 'int64' }) lifetimeSpent!: string;
  @ApiProperty({ format: 'date-time' }) updatedAt!: Date;
}

export class TransactionEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) walletId!: string;
  @ApiProperty({ format: 'uuid' }) userId!: string;
  @ApiProperty({ enum: TransactionType }) type!: TransactionType;
  @ApiProperty({ enum: TransactionStatus }) status!: TransactionStatus;
  @ApiProperty({ type: String, format: 'int64', description: 'Signed amount' }) amount!: string;
  @ApiProperty({ type: String, format: 'int64' }) balanceBefore!: string;
  @ApiProperty({ type: String, format: 'int64' }) balanceAfter!: string;
  @ApiPropertyOptional() referenceType?: string | null;
  @ApiPropertyOptional({ format: 'uuid' }) referenceId?: string | null;
  @ApiProperty({ format: 'date-time' }) createdAt!: Date;
}

export class ItemEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ example: 'ak47-redline' }) slug!: string;
  @ApiProperty({ example: 'AK-47 | Redline' }) name!: string;
  @ApiPropertyOptional() description?: string | null;
  @ApiProperty({ enum: ItemCategory }) category!: ItemCategory;
  @ApiProperty({ enum: ItemRarity }) rarity!: ItemRarity;
  @ApiProperty({ enum: ItemQuality }) quality!: ItemQuality;
  @ApiPropertyOptional({ format: 'uri' }) imageUrl?: string | null;
  @ApiPropertyOptional() weaponType?: string | null;
  @ApiPropertyOptional() skinName?: string | null;
  @ApiProperty({ type: String, format: 'int64' }) basePrice!: string;
  @ApiProperty() isTradable!: boolean;
  @ApiProperty() isMarketable!: boolean;
  @ApiProperty() isStattrak!: boolean;
  @ApiProperty() isActive!: boolean;
}

export class InventoryEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) userId!: string;
  @ApiProperty({ format: 'uuid' }) itemId!: string;
  @ApiProperty({ example: 1 }) quantity!: number;
  @ApiProperty() isEquipped!: boolean;
  @ApiProperty() isLocked!: boolean;
  @ApiPropertyOptional({ type: Number, example: 0.21, description: 'Wear value 0..1' }) floatValue?: number | null;
  @ApiPropertyOptional({ example: 'case' }) acquiredVia?: string | null;
  @ApiProperty({ format: 'date-time' }) acquiredAt!: Date;
}

export class MarketEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) sellerId!: string;
  @ApiPropertyOptional({ format: 'uuid' }) buyerId?: string | null;
  @ApiProperty({ format: 'uuid' }) itemId!: string;
  @ApiProperty({ type: String, format: 'int64' }) price!: string;
  @ApiProperty({ type: Number, example: 5.0, description: 'Marketplace fee %' }) feePct!: number;
  @ApiProperty({ enum: MarketListingStatus }) status!: MarketListingStatus;
  @ApiProperty({ format: 'date-time' }) listedAt!: Date;
  @ApiPropertyOptional({ format: 'date-time' }) soldAt?: Date | null;
  @ApiPropertyOptional({ format: 'date-time' }) expiresAt?: Date | null;
}

export class PurchaseEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) userId!: string;
  @ApiPropertyOptional({ format: 'uuid' }) itemId?: string | null;
  @ApiProperty({ example: 'item' }) productType!: string;
  @ApiProperty() quantity!: number;
  @ApiProperty({ type: String, format: 'int64' }) unitPrice!: string;
  @ApiProperty({ type: String, format: 'int64' }) totalPrice!: string;
  @ApiProperty({ example: 'COINS' }) currency!: string;
  @ApiProperty({ enum: PaymentMethod }) paymentMethod!: PaymentMethod;
  @ApiProperty({ enum: PurchaseStatus }) status!: PurchaseStatus;
  @ApiProperty({ format: 'date-time' }) createdAt!: Date;
}
