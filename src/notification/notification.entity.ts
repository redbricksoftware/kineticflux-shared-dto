import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  Relation,
} from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { User } from '../auth/user.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { NotificationTypeENUM } from '../shared/enums/notificationType.enum.js';

/**
 * In-app notification row. Fed by the token-svc → svc billing-event bridge
 * (`BillingEventDTO`) plus direct svc-side producers (Flux D Phase 4).
 * Append-only, like `SecretAccessLog`: no update/delete audit trail — the
 * only mutation a row ever receives is `readAt` transitioning from null to a
 * timestamp when the recipient reads it.
 */
@Index(['userId', 'readAt'])
@Index(['organizationId', 'createdAt'])
@Entity('notifications')
export class Notification {
  @ApiProperty({
    description: 'Notification id.',
    example: '018f1a2b-3c4d-7e5f-8b9c-0d1e2f3a4b5c',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  notificationId!: string;

  @ApiProperty({
    description: 'Owning organization id (tenant boundary).',
    example: '11111111-1111-1111-1111-111111111111',
    type: String,
    format: 'uuid',
  })
  @Column({ type: 'uuid', nullable: false })
  organizationId!: string;

  @ApiProperty({ description: 'Owning organization (relation).', type: () => Organization })
  @ManyToOne(() => Organization, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization>;

  @ApiProperty({
    description: 'Recipient user id.',
    example: '22222222-2222-2222-2222-222222222222',
    type: String,
    format: 'uuid',
  })
  @Column({ type: 'uuid', nullable: false })
  userId!: string;

  @ApiProperty({ description: 'Recipient user (relation).', type: () => User })
  @ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId', referencedColumnName: 'userId' })
  user!: Relation<User>;

  @ApiProperty({
    enum: NotificationTypeENUM,
    enumName: 'NotificationTypeENUM',
    description: 'Notification type (producer-defined).',
    example: NotificationTypeENUM.CREDIT_THRESHOLD,
  })
  @Column({ type: 'enum', enum: NotificationTypeENUM, enumName: 'notifications_type_enum', nullable: false })
  type!: NotificationTypeENUM;

  @ApiProperty({ description: 'Short title.', example: 'Flux credits below 20%', type: String })
  @Column({ type: 'varchar', length: 255, nullable: false })
  title!: string;

  @ApiProperty({
    description: 'Longer body text.',
    example: 'Your organization has used 82% of its monthly Flux credit allotment.',
    type: String,
  })
  @Column({ type: 'text', nullable: false })
  body!: string;

  @ApiProperty({
    description:
      'Producer-defined structured payload (e.g. thresholdPercent, remainingCredits). ' +
      'MUST NOT contain secrets or PII — this payload is persisted unredacted and rendered ' +
      'in-app/email to the recipient; credit numbers and event metadata only.',
    example: {},
    type: 'object',
    additionalProperties: true,
  })
  @Column({ type: 'jsonb', nullable: false, default: () => `'{}'` })
  data!: Record<string, unknown>;

  @ApiPropertyOptional({
    description: 'When the recipient read this notification; null while unread.',
    example: null,
    type: String,
    format: 'date-time',
    nullable: true,
  })
  @Column({ type: 'timestamptz', nullable: true })
  readAt!: Date | null;

  @ApiProperty({
    description: 'When the notification was created.',
    example: '2026-05-09T12:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;
}
