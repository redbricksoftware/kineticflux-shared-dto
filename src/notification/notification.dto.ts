import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsBoolean, IsEnum, IsOptional } from 'class-validator';
import { NotificationTypeENUM } from '../shared/enums/notificationType.enum.js';

/**
 * Read-side projection of `Notification` for the in-app notification
 * list/detail endpoints. Timestamps travel over the wire as ISO strings, not
 * `Date` objects.
 */
export class NotificationDTO {
  @ApiProperty({ type: String, format: 'uuid' }) notificationId!: string;
  @ApiProperty({ type: String, format: 'uuid' }) organizationId!: string;
  @ApiProperty({ type: String, format: 'uuid' }) userId!: string;
  @ApiProperty({ enum: NotificationTypeENUM, enumName: 'NotificationTypeENUM' }) type!: NotificationTypeENUM;
  @ApiProperty({ type: String }) title!: string;
  @ApiProperty({ type: String }) body!: string;
  @ApiProperty({ type: 'object', additionalProperties: true }) data!: Record<string, unknown>;
  @ApiPropertyOptional({ type: String, format: 'date-time', nullable: true }) readAt!: string | null;
  @ApiProperty({ type: String, format: 'date-time' }) createdAt!: string;
}

export class NotificationListDTO {
  @ApiProperty({ type: [NotificationDTO], description: 'Notification rows for the current page.' })
  items!: NotificationDTO[];

  @ApiPropertyOptional({ type: String, nullable: true, description: 'Cursor for the next page; null when no more results.' })
  nextCursor!: string | null;
}

/**
 * Per-user notification delivery preferences. `disabledTypes` opts a user out
 * of specific `NotificationTypeENUM` kinds while leaving the rest enabled.
 */
export class NotificationPreferencesDTO {
  @ApiProperty({ type: Boolean }) emailEnabled!: boolean;
  @ApiProperty({ type: Boolean }) webhookEnabled!: boolean;

  @ApiProperty({ enum: NotificationTypeENUM, enumName: 'NotificationTypeENUM', isArray: true })
  disabledTypes!: NotificationTypeENUM[];
}

/** PATCH body for `NotificationPreferencesDTO` — a partial merge onto the existing (or default) row. */
export class UpdateNotificationPreferencesDTO {
  @ApiPropertyOptional({ type: Boolean })
  @IsOptional()
  @IsBoolean()
  emailEnabled?: boolean;

  @ApiPropertyOptional({ type: Boolean })
  @IsOptional()
  @IsBoolean()
  webhookEnabled?: boolean;

  @ApiPropertyOptional({ enum: NotificationTypeENUM, enumName: 'NotificationTypeENUM', isArray: true })
  @IsOptional()
  @IsArray()
  @IsEnum(NotificationTypeENUM, { each: true })
  disabledTypes?: NotificationTypeENUM[];
}
