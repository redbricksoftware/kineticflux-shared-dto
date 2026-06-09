import { ApiProperty } from '@nestjs/swagger';
import { Column, Entity, Index } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { RunPriorityTierENUM } from '../shared/enums/flowRun.enum.js';
import { AssistModeENUM } from '../shared/enums/assistMode.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';

@Entity('organizations')
export class Organization {
  @ApiProperty({
    description: 'Stable UUID for this organization (tenant boundary).',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  organizationId!: string;

  @ApiProperty({
    description: 'Display name shown in the UI.',
    example: 'Acme Inc.',
    type: String,
  })
  @Column({ nullable: false })
  name!: string;

  @ApiProperty({
    description: 'URL-safe slug, unique across all organizations. Lowercase letters, digits, hyphens.',
    example: 'acme-inc',
    type: String,
  })
  @Index({ unique: true })
  @Column({ nullable: false })
  slug!: string;

  @ApiProperty({
    description: 'Whether the organization is active. Inactive orgs are read-only.',
    example: true,
    type: Boolean,
  })
  @Column({ type: 'boolean', default: true })
  isActive!: boolean;

  @ApiProperty({
    description:
      'Optional identifier linking this organization to a record in an external system (CRM, ticketing, professional-services tracking). Free-form, up to 128 characters.',
    example: 'ACME-001',
    type: String,
    required: false,
    nullable: true,
  })
  @Column({ type: 'varchar', length: 128, nullable: true })
  externalOrgId!: string | null;

  @ApiProperty({
    description: 'Maximum concurrent flow runs allowed for this organization.',
    example: 5,
    type: Number,
  })
  @Column({ type: 'int', nullable: false, default: 5 })
  runsMaxConcurrent!: number;

  @ApiProperty({ description: "Minimum allowed interval (seconds) between scheduled flow runs for this org. Platform-admin controlled. Default 900 (15 min).", example: 900, type: Number })
  @Column({ type: 'int', nullable: false, default: 900 })
  runsMinScheduleIntervalSeconds!: number;

  @ApiProperty({
    enum: RunPriorityTierENUM,
    enumName: 'RunPriorityTierENUM',
    description: 'Priority tier used by the runner queue scheduler.',
  })
  // M3: share the single PG enum type `run_priority_tier_enum` with
  // flow_runs.priorityTier (same TS enum). Without enumName TypeORM mints a second
  // per-table type (organizations_runsprioritytier_enum) that must be ALTER TYPE'd
  // in lockstep and silently drifts.
  @Column({ type: 'enum', enum: RunPriorityTierENUM, enumName: 'run_priority_tier_enum', nullable: false, default: RunPriorityTierENUM.DEFAULT })
  runsPriorityTier!: RunPriorityTierENUM;

  @ApiProperty({
    enum: AssistModeENUM,
    enumName: 'AssistModeENUM',
    description: 'Which Assist credentials this org uses (PLATFORM_KEY = shared platform key, BYOK = customer-supplied).',
  })
  // M3: explicit shared enumName (was auto-named per-table).
  @Column({ type: 'enum', enum: AssistModeENUM, enumName: 'assist_mode_enum', nullable: false, default: AssistModeENUM.PLATFORM_KEY })
  assistMode!: AssistModeENUM;

  /**
   * Email addresses notified when any flow in this org fails.
   *
   * Effective recipient list for the future notifier is:
   *   uniqByLowercase([...org.flowFailureContacts, flow.flowFailureContact].filter(Boolean))
   *
   * Append-not-replace: a flow's per-flow contact augments this list; it does NOT silence it.
   * Email delivery itself is deferred (Phase 3 of the alerts spec).
   */
  @ApiProperty({
    description:
      'Emails notified when any flow in this org fails. Appended-to (not replaced by) a flow-level contact.',
    example: ['oncall@acme.com'],
    type: [String],
    default: [],
  })
  @Column({ type: 'text', array: true, nullable: false, default: () => "'{}'" })
  flowFailureContacts!: string[];

  @Column(() => StandardFields, { prefix: false })
  standardFields!: StandardFields;
}
