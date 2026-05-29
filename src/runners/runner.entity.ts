import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  UpdateDateColumn,
} from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { RunnerCapabilityENUM } from '../shared/enums/runner-capability.enum.js';

/**
 * Runner / agent registration row.
 *
 * DRIFT NOTE: This entity was created alongside the Artifact Storage Phase 1
 * spec (`meta/docs/superpowers/specs/2026-05-08-artifact-storage-design.md`).
 * The spec assumes a pre-existing runner registration row (§3.1); no such row
 * existed in shared-dto before this commit. svc will need a migration to
 * create the `runners` table when this entity is consumed.
 *
 * Cloud workers register via their startup RPC; on-prem agents register via
 * `runner agent register`. Both paths set `capabilitiesJson` at registration
 * and refresh it on each heartbeat.
 *
 * Cloud workers: selfHosted = false, capabilities = [S3, SFTP]
 * On-prem agents: selfHosted = true,  capabilities = [S3, SFTP, LOCAL_FS]
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-artifact-storage-design.md` §3.1
 */
@Index('IDX_runners_hostname', ['hostname'])
@Entity('runners')
export class Runner {
  @ApiProperty({
    description: 'Runner primary key (UUID v4). Stable across restarts for on-prem agents.',
    example: 'r1b2c3d4-e5f6-7890-abcd-ef1234567890',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  runnerId: string;

  @ApiProperty({
    description: 'Hostname of the runner / agent host. Not unique — a host may register multiple times.',
    example: 'worker-prod-1.acme.internal',
    type: String,
  })
  @Column({ type: 'text', nullable: false })
  hostname: string;

  @ApiProperty({
    description:
      'True for customer-installable on-prem agents; false for platform cloud workers. ' +
      'Only self-hosted runners may report LOCAL_FS capability.',
    example: false,
    type: Boolean,
    default: false,
  })
  @Column({ type: 'boolean', nullable: false, default: false })
  selfHosted: boolean;

  @ApiPropertyOptional({
    description:
      'Array of DestinationKindENUM / RunnerCapabilityENUM values this runner supports. ' +
      'Set at registration and refreshed on each heartbeat. ' +
      'svc reads this at flow-save and run-enqueue time to validate LOCAL_FS destinations.',
    type: 'array',
    items: { type: 'string', enum: Object.values(RunnerCapabilityENUM) },
    example: [RunnerCapabilityENUM.S3, RunnerCapabilityENUM.SFTP],
    nullable: true,
  })
  @Column({ type: 'jsonb', nullable: true })
  capabilitiesJson: RunnerCapabilityENUM[] | null;

  @ApiProperty({
    description: 'Last heartbeat timestamp from the runner.',
    example: '2026-05-09T12:00:00.000Z',
    type: String,
    format: 'date-time',
    nullable: true,
  })
  @Column({ type: 'timestamptz', nullable: true })
  lastHeartbeatAt: Date | null;

  @ApiProperty({
    description: 'Whether the runner is currently considered online / active.',
    example: true,
    type: Boolean,
    default: true,
  })
  @Column({ type: 'boolean', nullable: false, default: true })
  active: boolean;

  @ApiProperty({
    description: 'When the runner first registered.',
    example: '2026-05-09T12:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  @CreateDateColumn({ type: 'timestamptz', name: 'createdAt' })
  createdAt: Date;

  @ApiProperty({
    description: 'When the runner row was last updated (registration refresh or heartbeat).',
    example: '2026-05-09T12:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  @UpdateDateColumn({ type: 'timestamptz', name: 'updatedAt' })
  updatedAt: Date;
}
