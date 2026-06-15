import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CommentableType, ContentStatus, EventStatus } from '@prisma/client';

/** Community domain: news, comments, forum, gallery, events. */

export class NewsEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ example: 'welcome-to-cs2-platform' }) slug!: string;
  @ApiProperty() title!: string;
  @ApiPropertyOptional() excerpt?: string | null;
  @ApiProperty() content!: string;
  @ApiPropertyOptional({ format: 'uri' }) coverUrl?: string | null;
  @ApiPropertyOptional({ format: 'uuid' }) authorId?: string | null;
  @ApiProperty({ enum: ContentStatus }) status!: ContentStatus;
  @ApiProperty() isPinned!: boolean;
  @ApiProperty() viewCount!: number;
  @ApiProperty({ type: [String], example: ['announcement'] }) tags!: string[];
  @ApiPropertyOptional({ format: 'date-time' }) publishedAt?: Date | null;
}

export class CommentEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) authorId!: string;
  @ApiProperty({ enum: CommentableType }) targetType!: CommentableType;
  @ApiProperty({ format: 'uuid' }) targetId!: string;
  @ApiPropertyOptional({ format: 'uuid' }) parentId?: string | null;
  @ApiProperty() content!: string;
  @ApiProperty() likeCount!: number;
  @ApiProperty() isEdited!: boolean;
  @ApiProperty({ format: 'date-time' }) createdAt!: Date;
}

export class ForumCategoryEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ example: 'general-discussion' }) slug!: string;
  @ApiProperty() name!: string;
  @ApiPropertyOptional() description?: string | null;
  @ApiProperty({ example: 1 }) position!: number;
  @ApiPropertyOptional({ format: 'uuid' }) parentId?: string | null;
  @ApiProperty() isLocked!: boolean;
  @ApiProperty() topicCount!: number;
  @ApiProperty() postCount!: number;
}

export class ForumTopicEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) categoryId!: string;
  @ApiProperty({ format: 'uuid' }) authorId!: string;
  @ApiProperty({ example: 'introduce-yourself' }) slug!: string;
  @ApiProperty() title!: string;
  @ApiProperty() isPinned!: boolean;
  @ApiProperty() isLocked!: boolean;
  @ApiProperty() viewCount!: number;
  @ApiProperty() postCount!: number;
  @ApiPropertyOptional({ format: 'date-time' }) lastPostAt?: Date | null;
}

export class ForumPostEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) topicId!: string;
  @ApiProperty({ format: 'uuid' }) authorId!: string;
  @ApiPropertyOptional({ format: 'uuid' }) parentId?: string | null;
  @ApiProperty() content!: string;
  @ApiProperty() likeCount!: number;
  @ApiProperty() isEdited!: boolean;
  @ApiProperty({ format: 'date-time' }) createdAt!: Date;
}

export class GalleryEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiPropertyOptional({ format: 'uuid' }) uploaderId?: string | null;
  @ApiProperty() title!: string;
  @ApiPropertyOptional() description?: string | null;
  @ApiProperty({ format: 'uri' }) imageUrl!: string;
  @ApiPropertyOptional({ format: 'uri' }) thumbnailUrl?: string | null;
  @ApiProperty({ example: 'image' }) type!: string;
  @ApiProperty({ enum: ContentStatus }) status!: ContentStatus;
  @ApiProperty() viewCount!: number;
  @ApiProperty() likeCount!: number;
  @ApiProperty({ type: [String] }) tags!: string[];
}

export class EventEntity {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ example: 'launch-tournament' }) slug!: string;
  @ApiProperty() title!: string;
  @ApiPropertyOptional() description?: string | null;
  @ApiPropertyOptional({ format: 'uuid' }) organizerId?: string | null;
  @ApiProperty({ enum: EventStatus }) status!: EventStatus;
  @ApiPropertyOptional() location?: string | null;
  @ApiPropertyOptional() maxParticipants?: number | null;
  @ApiProperty({ type: String, format: 'int64' }) prizePool!: string;
  @ApiProperty({ format: 'date-time' }) startsAt!: Date;
  @ApiPropertyOptional({ format: 'date-time' }) endsAt?: Date | null;
}
