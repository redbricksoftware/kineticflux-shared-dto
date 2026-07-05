import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Check, Column, CreateDateColumn, Entity, Index, UpdateDateColumn } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import {
  ConsentAckModeENUM,
  ConsentFeatureKeyENUM,
  ConsentFrequencyENUM,
  ConsentGateTypeENUM,
  ConsentNoticeStatusENUM,
} from '../shared/enums/consent.enum.js';
import { RoleENUM } from '../shared/enums/role.enum.js';

@Entity('consent_notices')
@Check(
  'ck_consent_notice_feature_coherence',
  `("gateType" = 'FEATURE' AND "featureKey" IS NOT NULL)
   OR ("gateType" = 'APP_WIDE' AND "featureKey" IS NULL)`,
)
@Check('ck_consent_notice_every_time_feature', `NOT ("frequency" = 'EVERY_TIME' AND "gateType" = 'APP_WIDE')`)
@Check(
  'ck_consent_notice_org_min_role',
  `("ackMode" = 'ORG' AND "minAckRole" IS NOT NULL)
   OR ("ackMode" = 'PER_USER' AND "minAckRole" IS NULL)`,
)
export class ConsentNotice {
  @ApiProperty({ description: 'Consent notice primary key.', type: String, format: 'uuid' })
  @PrimaryUuidV7Column()
  noticeId!: string;

  @ApiProperty({ description: 'Stable unique slug, e.g. community-templates-disclaimer.', type: String, maxLength: 128 })
  @Index('uq_consent_notices_key', { unique: true })
  @Column({ type: 'varchar', length: 128, nullable: false })
  key!: string;

  @ApiProperty({ description: 'Title shown in the consent modal.', type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, nullable: false })
  title!: string;

  @ApiProperty({ description: 'Markdown body rendered (sanitized) in the consent modal.', type: String })
  @Column({ type: 'text', nullable: false })
  body!: string;

  @ApiProperty({ description: 'Notice version. Bumped explicitly; prior-version acks stop satisfying the gate.', type: Number })
  @Column({ type: 'int', nullable: false, default: 1 })
  version!: number;

  @ApiProperty({ enum: ConsentGateTypeENUM, enumName: 'ConsentGateTypeENUM' })
  @Column({ type: 'enum', enum: ConsentGateTypeENUM, enumName: 'consent_gate_type_enum', nullable: false })
  gateType!: ConsentGateTypeENUM;

  @ApiPropertyOptional({ enum: ConsentFeatureKeyENUM, enumName: 'ConsentFeatureKeyENUM', nullable: true })
  @Column({ type: 'enum', enum: ConsentFeatureKeyENUM, enumName: 'consent_feature_key_enum', nullable: true })
  featureKey!: ConsentFeatureKeyENUM | null;

  @ApiProperty({ enum: ConsentAckModeENUM, enumName: 'ConsentAckModeENUM' })
  @Column({ type: 'enum', enum: ConsentAckModeENUM, enumName: 'consent_ack_mode_enum', nullable: false })
  ackMode!: ConsentAckModeENUM;

  @ApiPropertyOptional({
    description: 'ORG mode only: minimum org role allowed to sign on behalf of the org.',
    enum: RoleENUM,
    enumName: 'RoleENUM',
    nullable: true,
  })
  @Column({ type: 'varchar', length: 32, nullable: true })
  minAckRole!: RoleENUM | null;

  @ApiProperty({
    description: 'Org roles bound by this notice. Empty array = all org roles.',
    enum: RoleENUM,
    isArray: true,
  })
  @Column({ type: 'jsonb', nullable: false, default: () => `'[]'::jsonb` })
  targetRoles!: RoleENUM[];

  @ApiProperty({ enum: ConsentFrequencyENUM, enumName: 'ConsentFrequencyENUM' })
  @Column({ type: 'enum', enum: ConsentFrequencyENUM, enumName: 'consent_frequency_enum', nullable: false })
  frequency!: ConsentFrequencyENUM;

  @ApiProperty({ description: 'EVERY_TIME only: server-side max ack age in hours.', type: Number, default: 24 })
  @Column({ type: 'int', nullable: false, default: 24 })
  everyTimeTtlHours!: number;

  @ApiProperty({ enum: ConsentNoticeStatusENUM, enumName: 'ConsentNoticeStatusENUM' })
  @Index('ix_consent_notices_status')
  @Column({
    type: 'enum',
    enum: ConsentNoticeStatusENUM,
    enumName: 'consent_notice_status_enum',
    nullable: false,
    default: ConsentNoticeStatusENUM.DRAFT,
  })
  status!: ConsentNoticeStatusENUM;

  @ApiProperty({ type: String, format: 'date-time' })
  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @ApiProperty({ type: String, format: 'date-time' })
  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}
