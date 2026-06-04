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
 *
 * TENANCY — runners are PLATFORM-GLOBAL by design; there is NO `organizationId`
 * column, and this is intentional (audit ref: shared-dto-1, 2026-06-04 review).
 * A Runner row is a worker/agent registration record, not a tenant entity.
 * Cloud workers are shared across all orgs; on-prem agents belong to a customer
 * deployment but register against the shared control plane. The `MissingOrgFilterGuard`
 * does NOT apply to `runners` queries — there is no org column for it to require.
 *
 * Dispatch authorization is enforced on the OWNING `FlowRun`, never on the Runner:
 * a run is org-scoped via `FlowRun.organizationId`, the dispatch path verifies the
 * caller's org owns the FlowRun, and only THEN is a runner selected by capability
 * (`selfHosted` + `capabilitiesJson`). The Runner lookup is a capability match, not
 * a tenant-data read, so it carries no cross-org leakage risk. Do NOT add a guard or
 * ESLint rule that expects `runners.organizationId` to exist.
 */
@Index('IDX_runners_hostname', ['hostname'])
// M2: backs the stale-runner sweep (WHERE active = true AND lastHeartbeatAt < cutoff).
@Index('IDX_runners_active_heartbeat', ['active', 'lastHeartbeatAt'])
@Entity('runners')
export class Runner {
  @ApiProperty({
    description: 'Runner primary key (UUID v7). Stable across restarts for on-prem agents.',
    example: '018f1a2b-3c4d-7e5f-9d0e-1f2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  runnerId!: string;

  @ApiProperty({
    description: 'Hostname of the runner / agent host. Not unique — a host may register multiple times.',
    example: 'worker-prod-1.acme.internal',
    type: String,
  })
  @Column({ type: 'text', nullable: false })
  hostname!: string;

  @ApiProperty({
    description:
      'True for customer-installable on-prem agents; false for platform cloud workers. ' +
      'Only self-hosted runners may report LOCAL_FS capability.',
    example: false,
    type: Boolean,
    default: false,
  })
  @Column({ type: 'boolean', nullable: false, default: false })
  selfHosted!: boolean;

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
  // shared-dto-21 (DEFERRED, 2026-06-04): jsonb works correctly here. A switch to
  // `@Column({ type: 'text', array: true })` (and a `capabilities` rename) is more
  // type-consistent with Connector.allowedAuthTypes, but it requires a coordinated
  // svc migration (`ALTER COLUMN "capabilitiesJson" TYPE text[]
  // USING ARRAY(SELECT jsonb_array_elements_text("capabilitiesJson"))`) AND updates
  // to the svc consumer (artifact-validation.service.ts `capabilitiesJson?.includes`).
  // Not started here — no data-model consistency pass is in flight, and an
  // entity-only change would diverge from the DB and break svc boot. Batch with a
  // future Runner schema pass (alongside shared-dto-1 if it ever becomes Option A).
  @Column({ type: 'jsonb', nullable: true })
  capabilitiesJson!: RunnerCapabilityENUM[] | null;

  @ApiProperty({
    description: 'Last heartbeat timestamp from the runner.',
    example: '2026-05-09T12:00:00.000Z',
    type: String,
    format: 'date-time',
    nullable: true,
  })
  @Column({ type: 'timestamptz', nullable: true })
  lastHeartbeatAt!: Date | null;

  @ApiProperty({
    description: 'Whether the runner is currently considered online / active.',
    example: true,
    type: Boolean,
    default: true,
  })
  @Column({ type: 'boolean', nullable: false, default: true })
  active!: boolean;

  @ApiProperty({
    description: 'When the runner first registered.',
    example: '2026-05-09T12:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  @CreateDateColumn({ type: 'timestamptz', name: 'createdAt' })
  createdAt!: Date;

  @ApiProperty({
    description: 'When the runner row was last updated (registration refresh or heartbeat).',
    example: '2026-05-09T12:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  @UpdateDateColumn({ type: 'timestamptz', name: 'updatedAt' })
  updatedAt!: Date;
}
