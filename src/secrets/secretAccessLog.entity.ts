import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  Relation,
} from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { SecretRef } from './secretRef.entity.js';

export enum SecretAccessActorTypeENUM {
  USER = 'USER',
  WORKER = 'WORKER',
  SYSTEM = 'SYSTEM',
}

export enum SecretAccessActionENUM {
  READ = 'READ',
  WRITE = 'WRITE',
  DELETE = 'DELETE',
  AUTH_FAILED = 'AUTH_FAILED',
  // Phase 2 additions:
  KEK_INIT = 'KEK_INIT',
  KEK_ROTATE = 'KEK_ROTATE',
  KEK_VERIFY = 'KEK_VERIFY',
  KEK_LOCK = 'KEK_LOCK',
  KEK_RECOVER = 'KEK_RECOVER',
  DEK_WRAP = 'DEK_WRAP',
  DEK_UNWRAP = 'DEK_UNWRAP',
  MIGRATION_WRAP = 'MIGRATION_WRAP',
  MIGRATION_ROLLBACK = 'MIGRATION_ROLLBACK',
  PHASE1_FALLBACK = 'PHASE1_FALLBACK',
}

export enum SecretAccessSourceENUM {
  SVC = 'SVC',
  RUNNER = 'RUNNER',
}

@Entity('secret_access_logs')
@Index(['organizationId', 'createdAt'])
@Index(['secretRefId', 'createdAt'])
export class SecretAccessLog {
  @ApiProperty({
    description: 'Access log entry primary key (UUID v7).',
    example: '018f1a2b-3c4d-7e5f-8b9c-0d1e2f3a4b5c',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  accessLogId: string;

  // Nullable so platform-level operations (no owning org, e.g. Assist platform
  // API-key writes) can still be audited.
  @ApiPropertyOptional({
    description:
      'Owning organization id. Null for platform-level operations (e.g. Assist platform API-key writes) that have no owning org.',
    example: '11111111-2222-3333-4444-555555555555',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  @Column({ type: 'uuid', nullable: true })
  organizationId: string | null;

  @ManyToOne(() => Organization, { nullable: true })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization?: Relation<Organization>;

  @ApiPropertyOptional({
    description:
      'SecretRef the action targeted. Loose reference: may be null for AUTH_FAILED events or for refs deleted/mid-create rolled back after the event.',
    example: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  @Column({ type: 'uuid', nullable: true })
  secretRefId?: string;

  // Loose reference: audit logs record events for refs that may not exist yet
  // (mid-create rollback), have been deleted, or never existed (AUTH_FAILED).
  @ManyToOne(() => SecretRef, {
    nullable: true,
    onDelete: 'SET NULL',
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'secretRefId', referencedColumnName: 'secretRefId' })
  secretRef?: Relation<SecretRef>;

  @ApiProperty({
    description: 'Actor category for the access event.',
    enum: SecretAccessActorTypeENUM,
    enumName: 'SecretAccessActorTypeENUM',
    example: SecretAccessActorTypeENUM.USER,
  })
  @Column({ type: 'enum', enum: SecretAccessActorTypeENUM, nullable: false })
  actorType: SecretAccessActorTypeENUM;

  @ApiProperty({
    description:
      'Free-form actor identifier. For USER it is the user id; for WORKER/SYSTEM it is a process or job identifier.',
    example: 'aa11bb22-cc33-dd44-ee55-ff6677889900',
    type: String,
  })
  @Column({ type: 'text', nullable: false })
  actorId: string;

  @ApiProperty({
    description: 'Action performed against the secret store.',
    enum: SecretAccessActionENUM,
    enumName: 'SecretAccessActionENUM',
    example: SecretAccessActionENUM.READ,
  })
  @Column({ type: 'enum', enum: SecretAccessActionENUM, nullable: false })
  action: SecretAccessActionENUM;

  @ApiProperty({
    description: 'Process that recorded the event.',
    enum: SecretAccessSourceENUM,
    enumName: 'SecretAccessSourceENUM',
    example: SecretAccessSourceENUM.SVC,
  })
  @Column({ type: 'enum', enum: SecretAccessSourceENUM, nullable: false })
  source: SecretAccessSourceENUM;

  @ApiPropertyOptional({
    description: 'Source IP address of the request, when available.',
    example: '203.0.113.42',
    type: String,
    nullable: true,
  })
  @Column({ type: 'inet', nullable: true })
  ipAddress?: string;

  @ApiProperty({
    description: 'Whether the action completed successfully.',
    example: true,
    type: Boolean,
  })
  @Column({ type: 'boolean', nullable: false })
  succeeded: boolean;

  @ApiPropertyOptional({
    description: 'Free-form failure reason; populated when succeeded = false.',
    example: 'vault token expired',
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  errorReason?: string;

  @ApiProperty({
    description: 'ISO datetime when the event was recorded.',
    example: '2026-05-08T13:24:00.000Z',
    type: String,
    format: 'date-time',
  })
  @Column({ type: 'timestamptz', nullable: false, default: () => 'NOW()' })
  createdAt: Date;
}
