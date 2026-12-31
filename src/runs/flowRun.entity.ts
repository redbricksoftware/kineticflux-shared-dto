import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { IsEnum, IsInt, IsObject, IsOptional, IsUUID, Max, Min } from 'class-validator';
import { MaxJsonSize } from '../shared/validators/maxJsonSize.validator.js';
import {
  BeforeInsert,
  Check,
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
import { uuidv7 } from '../shared/uuid.js';
import {
  FlowRunKindENUM,
  RunPriorityTierENUM,
  RunStatusENUM,
  RunTriggerENUM,
} from '../shared/enums/flowRun.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import type { StepUpgrade } from '../upgrade/types.js';
import type { FlowGraph } from './flow.entity.js';
import { Flow } from './flow.entity.js';
import { Trigger } from '../triggers/trigger.entity.js';
import { FlowVersion } from './flowVersion.entity.js';
import { RerunOptionsDTO } from './rerunOptions.dto.js';

/** A step of a run, or a tool in it, with the version in which a worker has to know it. */
export interface RequiredStep {
  nodeId: string;
  componentId: string;
  version: number;
}

@Check(`("kind" = 'FULL' AND "targetVertexId" IS NULL) OR ("kind" = 'PARTIAL' AND "targetVertexId" IS NOT NULL)`)
@Index(['organizationId', 'status'])
@Index(['status', 'heartbeatAt'])
@Index(['status', 'enqueuedAt'])
@Index(['parentFlowRunId'])
@Index(['organizationId', 'rootFlowRunId'])
// DTO-PERF-003: both indexes below already exist in the physical schema
// (svc InitialSchema baseline — ix_flow_runs_org_enqueued /
// ix_flow_runs_org_flow_enqueued, on the partitioned flow_runs table) and
// DbOptimizationWave's own migration comment cites ix_flow_runs_org_flow_enqueued
// as already covering the "no index leading with flowId" concern. This
// entity had never declared them, so `migration:generate` would have
// proposed DROPPING two live, load-bearing indexes — the same class of
// entity<->DDL drift as DTO-ARCH-010. Metadata-only: no new migration, the
// index already exists. Named to match the physical index exactly so
// TypeORM's schema diff doesn't see a rename either.
@Index('ix_flow_runs_org_enqueued', ['organizationId', 'enqueuedAt'])
@Index('ix_flow_runs_org_flow_enqueued', ['organizationId', 'flowId', 'enqueuedAt'])
@Entity('flow_runs')
export class FlowRun {
  @ApiProperty({ description: 'Unique flow-run identifier', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' })
  @PrimaryUuidV7Column()
  flowRunId!: string;

  @BeforeInsert()
  ensureFlowRunId() {
    if (!this.flowRunId) {
      this.flowRunId = uuidv7();
    }
  }

  @ApiProperty({ description: 'Owning organization id', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' })
  @Column({ type: 'uuid', nullable: false })
  organizationId!: string;

  @ApiProperty({ description: 'Owning organization (relation)', type: () => Organization })
  @ManyToOne(() => Organization, { nullable: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization>;

  @ApiProperty({ description: 'Flow being executed', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' })
  @Column({ type: 'uuid', nullable: false })
  flowId!: string;

  @ApiProperty({ description: 'Flow being executed (relation)', type: () => Flow })
  @ManyToOne(() => Flow, { nullable: false })
  @JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' })
  flow!: Relation<Flow>;

  @ApiProperty({ description: 'Original flow-run id this run is a manual rerun of; null when the run is the original', example: null, type: String, format: 'uuid', nullable: true })
  @Column({ type: 'uuid', nullable: true })
  parentFlowRunId!: string | null;

  @ApiPropertyOptional({ description: 'Original FlowRun (relation); null when not a rerun', type: () => FlowRun, nullable: true })
  // flowrunverte-1-1: navigation-only self-reference, NOT a managed physical FK.
  // `createForeignKeyConstraints: false` because this table (`flow_runs`) is
  // PARTITION BY RANGE("enqueuedAt") with a COMPOSITE PK ("flowRunId",
  // "enqueuedAt"); Postgres cannot create a foreign key referencing only
  // `flowRunId` (not a unique key alone), so no such FK exists physically. Made
  // explicit so `migration:generate` can't propose a bogus/failing constraint;
  // matches `FlowRunVertexResult.flowRun`, the sibling reference into this same
  // partitioned table.
  @ManyToOne(() => FlowRun, { nullable: true, createForeignKeyConstraints: false })
  @JoinColumn({ name: 'parentFlowRunId', referencedColumnName: 'flowRunId' })
  parentFlowRun!: Relation<FlowRun> | null;

  @ApiPropertyOptional({ description: 'Root of the manual-rerun chain this run belongs to; null when the run is not a rerun. Set to the original run id on every rerun (spec 2026-07-18-rerun-ux D4).', example: null, type: String, format: 'uuid', nullable: true })
  @Column({ type: 'uuid', nullable: true })
  rootFlowRunId!: string | null;

  @ApiPropertyOptional({ description: 'FlowVersion used for this run; null for pre-versioning runs', example: null, type: String, format: 'uuid', nullable: true })
  @Index()
  @Column({ type: 'uuid', nullable: true })
  flowVersionId!: string | null;

  @ManyToOne(() => FlowVersion, { nullable: true })
  @JoinColumn({ name: 'flowVersionId', referencedColumnName: 'flowVersionId' })
  flowVersion!: Relation<FlowVersion> | null;

  // WEB-ARCH-003: NOT a persisted column (no @Column — TypeORM never reads/writes
  // this field). It is a run-detail-only convenience projection of the joined
  // flowVersion relation's versionNumber, attached at read time by
  // svc's RunsQueryService.get() when it eager-loads flowVersion. Declaring it
  // here (rather than leaving it an undeclared field attached via a structural
  // `as FlowRun & { flowVersionNumber?: number }` cast on both the svc producer
  // and the web consumer) makes the run-detail wire contract enforced by the
  // shared DTO instead of living only in two independent, driftable casts.
  // Undefined on every read path that doesn't populate it (list/bulk queries).
  @ApiPropertyOptional({
    description:
      "FlowVersion.versionNumber for this run's flowVersion. NOT a persisted column " +
      "— populated at read time by svc's run-detail query from the joined FlowVersion " +
      'relation; undefined on list/bulk read paths that do not join it.',
    example: 3,
    type: Number,
    nullable: true,
  })
  flowVersionNumber?: number;

  // WEB-ARCH-003: NOT a persisted column — same pattern as flowVersionNumber above.
  // Populated ONLY by the run-detail read path (svc's RunsQueryService.get()),
  // which computes rerun eligibility from the run + its flow's current state.
  // Undefined on every other read path (list/bulk queries).
  @ApiPropertyOptional({ description: 'Rerun preflight — populated ONLY by the run-detail read path.', type: () => RerunOptionsDTO })
  rerunOptions?: RerunOptionsDTO;

  // WEB-ARCH-003: NOT a persisted column — same pattern as flowVersionNumber above.
  // Populated ONLY by the list read path (count of runs sharing this run's
  // rootFlowRunId chain). Undefined on run-detail and other read paths.
  @ApiPropertyOptional({ description: 'Total runs in this chain (1 = no chain) — populated ONLY by the list read path.', type: Number })
  chainCount?: number;

  // AUTODIAG task 1: NOT a persisted column — same WEB-ARCH-003 pattern as
  // chainCount above. Populated ONLY by the list read path.
  @ApiPropertyOptional({ description: 'True when a diagnosis exists for this run. NOT persisted — populated ONLY by the list read path.', type: Boolean })
  hasDiagnosis?: boolean;

  // WEB-ARCH-003: NOT a persisted column, same pattern as flowVersionNumber above.
  @ApiPropertyOptional({
    description:
      'Why a waiting run does not start: the steps that no worker which is running now can execute in this version. It starts ' +
      'when such a worker is there. NOT persisted — populated ONLY by the run-detail read path, and only while there is such a step.',
    type: 'array',
    items: { type: 'object', properties: { nodeId: { type: 'string' }, componentId: { type: 'string' }, version: { type: 'number' } } },
  })
  waitingForSteps?: RequiredStep[];

  @ApiPropertyOptional({ description: 'Trigger that initiated this run; null for manual / API / scheduled runs that did not pass through a Trigger row.', example: null, type: String, format: 'uuid', nullable: true })
  @Column({ type: 'uuid', nullable: true })
  triggerId!: string | null;

  @ApiPropertyOptional({ description: 'Trigger (relation); null when not webhook/scheduled-triggered.', type: () => Trigger, nullable: true })
  @ManyToOne(() => Trigger, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'triggerId', referencedColumnName: 'triggerId' })
  trigger!: Relation<Trigger> | null;

  @ApiProperty({ enum: RunStatusENUM, enumName: 'RunStatusENUM', description: 'Current run lifecycle status', example: RunStatusENUM.QUEUED })
  @Column({ type: 'enum', enum: RunStatusENUM, enumName: 'run_status_enum', nullable: false })
  status!: RunStatusENUM;

  @ApiProperty({ enum: RunTriggerENUM, enumName: 'RunTriggerENUM', description: 'How this run was initiated', example: RunTriggerENUM.API })
  @Column({ type: 'enum', enum: RunTriggerENUM, enumName: 'run_trigger_enum', nullable: false })
  triggeredBy!: RunTriggerENUM;

  @ApiPropertyOptional({ description: 'Virtual MCP server that triggered this run (program D); null for non-MCP runs.', example: null, type: String, format: 'uuid', nullable: true })
  @Column({ type: 'uuid', nullable: true })
  mcpServerId!: string | null;

  @ApiProperty({ description: 'User id that initiated this run; null for system-triggered runs', example: null, type: String, format: 'uuid', nullable: true })
  @Column({ type: 'uuid', nullable: true })
  actorUserId!: string | null;

  @ApiPropertyOptional({ description: 'User that initiated this run (relation); null for system-triggered runs', type: () => User, nullable: true })
  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'actorUserId', referencedColumnName: 'userId' })
  actorUser!: Relation<User> | null;

  @ApiProperty({ enum: RunPriorityTierENUM, enumName: 'RunPriorityTierENUM', description: 'Priority queue tier for this run', example: RunPriorityTierENUM.DEFAULT })
  @Column({ type: 'enum', enum: RunPriorityTierENUM, enumName: 'run_priority_tier_enum', nullable: false })
  priorityTier!: RunPriorityTierENUM;

  @ApiProperty({ enum: FlowRunKindENUM, enumName: 'FlowRunKindENUM', description: 'FULL = whole graph; PARTIAL = the upstream cone rooted at targetVertexId; SINGLE_VERTEX = targetVertexId alone, seeded from the caller-supplied inputs', example: FlowRunKindENUM.FULL })
  @Column({ type: 'enum', enum: FlowRunKindENUM, enumName: 'flow_run_kind_enum', nullable: false, default: FlowRunKindENUM.FULL })
  kind!: FlowRunKindENUM;

  @ApiProperty({ description: 'Vertex id that is the target of a PARTIAL or SINGLE_VERTEX run; null for FULL runs', example: null, type: String, nullable: true })
  @Column({ type: 'text', nullable: true })
  targetVertexId!: string | null;

  @ApiPropertyOptional({ description: 'Conversation session key for chat-triggered runs; null otherwise', type: String, nullable: true })
  @Index()
  @Column({ type: 'text', nullable: true })
  sessionId!: string | null;

  @ApiPropertyOptional({ description: 'Conversation this run belongs to; null for non-chat runs', type: String, format: 'uuid', nullable: true })
  @Column({ type: 'uuid', nullable: true })
  conversationId!: string | null;

  @ApiPropertyOptional({ description: 'Interacting principal (external chatter); NOT a kineticflux user', type: String, nullable: true })
  @Column({ type: 'text', nullable: true })
  principalId!: string | null;

  @ApiProperty({ description: 'Input payload for the run', example: {}, type: 'object', additionalProperties: true })
  @Column({ type: 'jsonb', nullable: false, default: () => `'{}'` })
  inputs!: object;

  /**
   * Where the inputs are, when svc put them in the bucket for a run on an agent; `inputs` then
   * holds a note about that. Only svc writes it. A `$ref` in `inputs` says nothing: it can be from
   * the caller. Never loaded by default, so no answer of the API holds it.
   */
  @Column({ type: 'text', nullable: true, select: false })
  offloadedInputsKey?: string | null;

  // H5 perf: heavy jsonb columns are `select: false` so list/grid/bulk reads
  // never drag these off TOAST. A flowSnapshot alone can be hundreds of KB, so
  // a 50-row page would otherwise ship megabytes of graph JSON nobody renders.
  // Read sites that genuinely need them addSelect explicitly: the run-detail
  // endpoint (runsQuery.get), the run inspector, the partial-run reuse preview,
  // the webhook run-status projection, the cost sample-sizer, and the worker's
  // FlowRunRepository.load() (the executor reads flowSnapshot + seedOutputs).
  // `inputs` and `error` stay selected — both are small and shown in lists.
  // Mirrors flowRunVertexResult.inputPayload/outputPayload.
  @ApiProperty({
    description: 'Snapshot of the flow graph at enqueue time so the run is immutable to subsequent edits',
    type: 'object',
    additionalProperties: true,
    example: { nodes: [], edges: [], viewport: { x: 0, y: 0, zoom: 1 } },
  })
  @Column({ type: 'jsonb', nullable: false, select: false })
  flowSnapshot!: FlowGraph;

  /**
   * The graph as a run of the cloud executes it, prepared by svc: the steps of this run (for a target those that lead to it),
   * each moved to the live version of its component, and what the upgrade says about each step that was of another version.
   * `flowSnapshot` stays as the author saved it, and the hashes are of that one (D122). Null means that there is no step to
   * report: the run executes `flowSnapshot`. It does not mean "nothing was moved", for a step that could not be moved is
   * reported, too, and stops the run. Always null for a run on an agent, which moves the steps itself.
   */
  @Column({ type: 'jsonb', nullable: true, select: false })
  preparedGraph?: { graph: FlowGraph; steps: StepUpgrade[] } | null;

  /** `runner_v1.step_sets`: which steps, as componentId@version, a worker has to know to take this run. Null for a run on an agent. */
  @Column({ type: 'uuid', nullable: true, select: false })
  stepSetId?: string | null;

  /** Somebody has asked for the end of this run while it was running. It gets no further attempt. */
  @Column({ type: 'timestamptz', nullable: true, select: false })
  cancelRequestedAt?: Date | null;

  @ApiProperty({ description: 'Final result envelope from the engine; null until the run terminates', example: null, type: 'object', additionalProperties: true, nullable: true })
  @Column({ type: 'jsonb', nullable: true, select: false })
  result!: object | null;

  @ApiProperty({ description: 'Per-vertex configuration hashes used for partial-run reuse', example: null, type: 'object', additionalProperties: { type: 'string' }, nullable: true })
  @Column({ type: 'jsonb', nullable: true, select: false })
  vertexConfigHashes!: Record<string, string> | null;

  @ApiProperty({ description: 'Per-vertex outputs reused from prior runs (PARTIAL with REUSE strategy)', example: null, type: 'object', additionalProperties: true, nullable: true })
  @Column({ type: 'jsonb', nullable: true, select: false })
  seedOutputs!: Record<string, unknown> | null;

  @ApiProperty({ description: 'Terminal error JSON when status is FAILED/TIMED_OUT; null otherwise', example: null, type: 'object', additionalProperties: true, nullable: true })
  @Column({ type: 'jsonb', nullable: true })
  error!: object | null;

  @ApiProperty({ description: 'Current attempt number (1-based, including the first try)', example: 1, type: Number })
  @Column({ type: 'int', nullable: false, default: 1 })
  attempt!: number;

  @ApiProperty({ description: 'Maximum retry attempts (including the first try)', example: 3, type: Number })
  @Column({ type: 'int', nullable: false, default: 3 })
  maxRetries!: number;

  @ApiProperty({ description: 'Whether the engine should auto-retry on transient failures', example: true, type: Boolean })
  @Column({ type: 'boolean', nullable: false, default: true })
  autoRetry!: boolean;

  @ApiProperty({ description: 'Per-run timeout in seconds; null = use default', example: null, type: Number, nullable: true })
  @Column({ type: 'int', nullable: true })
  timeoutSeconds!: number | null;

  @ApiProperty({ description: 'Worker id that picked up this run; null until claimed', example: null, type: String, nullable: true })
  @Column({ type: 'text', nullable: true })
  workerId!: string | null;

  @ApiPropertyOptional({ description: 'Runner package.json version that executed this run, e.g. "1.4.2". Null until claimed.', type: String, nullable: true })
  @Column({ type: 'text', nullable: true })
  runnerVersion!: string | null;

  @ApiPropertyOptional({ description: 'Stable friendly name of the runner process instance, e.g. "brave-amber-otter". Bridged to host/pid in the runner boot log.', type: String, nullable: true })
  @Column({ type: 'text', nullable: true })
  runnerInstanceId!: string | null;

  @ApiProperty({ description: 'When the worker began executing this run', example: null, type: String, format: 'date-time', nullable: true })
  @Column({ type: 'timestamptz', nullable: true })
  startedAt!: Date | null;

  @ApiProperty({ description: 'When the run reached a terminal state', example: null, type: String, format: 'date-time', nullable: true })
  @Column({ type: 'timestamptz', nullable: true })
  finishedAt!: Date | null;

  @ApiProperty({ description: 'Last heartbeat from the worker; used for stuck-run detection', example: null, type: String, format: 'date-time', nullable: true })
  @Column({ type: 'timestamptz', nullable: true })
  heartbeatAt!: Date | null;

  /**
   * Durability marker for the flow-compute flux-credit charge. Set only after
   * token-svc has accepted the debit for this run; NULL means "terminal but not
   * yet charged", which is exactly the predicate the sweep re-drives. The charge
   * itself is idempotent on flowRunId, so a crash between the POST and this
   * stamp self-heals (the sweep's replay is a no-op that re-stamps).
   */
  @ApiPropertyOptional({ description: 'When the compute of this run was settled: charged, or found to be free because the platform lost every attempt. Null until then (never-started runs stay null forever).', type: String, format: 'date-time', nullable: true })
  @Column({ type: 'timestamptz', nullable: true })
  computeChargedAt!: Date | null;

  /**
   * Each attempt in order, `ms` once it has ended. Written only by the trigger
   * `flow_runs_compute_attempts` of svc, never by an application. `kept`: how much of `ms`
   * went into steps whose output the next attempt went on with. `wrote`: it had begun to
   * write to the outside. `lost`: the platform lost it, `seen` (epoch ms) is its last sign
   * of life. `free`: it is not charged for that.
   * Not loaded by default; null for runs from before it was recorded.
   */
  @ApiPropertyOptional({ description: 'How long each attempt has computed (`ms`), and how much of it went into steps whose output the next attempt went on with (`kept`). An attempt with `free` (the platform lost its worker) is not charged. Populated ONLY by the run-detail read path.', type: 'array', items: { type: 'object', additionalProperties: true }, nullable: true })
  @Column({ type: 'jsonb', nullable: true, select: false })
  computeAttempts?: Array<{ attempt: number; ms?: number; kept?: number; wrote?: boolean; lost?: boolean; seen?: number; free?: boolean }> | null;

  // WEB-ARCH-003: NOT a persisted column, same pattern as flowVersionNumber above.
  @ApiPropertyOptional({ description: 'The compute in milliseconds that this run is charged for: of the first three attempts all work that was kept and the longest of the rest, which was repeated, and every further attempt in full, without the free ones. Null when the attempts were not recorded; the charge is then finishedAt - startedAt. NOT persisted — populated ONLY by the run-detail read path.', type: Number, nullable: true })
  billableComputeMs?: number | null;

  @ApiProperty({ description: 'When the run was enqueued', example: '2026-05-09T12:00:00.000Z', type: String, format: 'date-time' })
  @CreateDateColumn({ type: 'timestamptz', name: 'enqueuedAt' })
  enqueuedAt!: Date;

  /**
   * Whose run this is: a claim writes a new one (`runner_v1.claim_next_run`), and only who knows it can read the run or
   * write to it. Whoever puts the run back changes it, so a worker that comes back late finds that the run is no longer its
   * own. It is never given out by the API.
   */
  @ApiHideProperty()
  @Exclude({ toPlainOnly: true })
  @Column({ type: 'text', nullable: true })
  enqueueNonce!: string | null;

  /**
   * The `enqueueNonce` of the attempt that has written nothing yet. The worker sets it
   * when it claims the run and clears it before the first step whose repetition could
   * write twice; the reaper repeats the attempt of a lost worker only while the two are
   * equal. Anything else, also what a worker that does not know the column leaves behind,
   * means "may have written". Internal to the runner, so it is never loaded by default.
   */
  @Column({ type: 'text', nullable: true, select: false })
  unwrittenNonce?: string | null;

  @ApiProperty({ description: 'No longer counted: a waiting run cannot lose its place any more. Always 0 for new runs.', example: 0, type: Number })
  @Column({ type: 'smallint', nullable: false, default: 0 })
  rescueAttempt!: number;

  @Column({ type: 'uuid', nullable: true })
  @Index()
  @ApiPropertyOptional()
  executionTargetAgentId?: string | null;

  @Column({ type: 'timestamptz', nullable: true })
  @ApiPropertyOptional({ description: 'When the next attempt of this run may start. NULL = at once.' })
  retryAvailableAt?: Date | null;

  @ApiProperty({ description: 'Sum of costMicros across all vertex rows for this run.', example: '4231', type: String })
  @Column({ type: 'bigint', nullable: false, default: 0 })
  totalCostMicros!: string;

  @ApiProperty({ description: 'How many model calls of this run have a price that is not known. When it is not 0, totalCostMicros is only the known part of the cost.', example: 0, type: Number })
  @Column({ type: 'integer', nullable: false, default: 0 })
  unpricedCallCount!: number;

  @ApiProperty({ description: 'Standard audit fields (createdDate, updatedDate, createdBy, updatedBy)', type: () => StandardFields })
  @Column(() => StandardFields, { prefix: false })
  standardFields!: StandardFields;
}

export class CreateFlowRunDTO {
  @ApiProperty({ description: 'Owning organization id', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' })
  @IsUUID()
  organizationId!: string;

  @ApiProperty({ description: 'Flow to execute', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' })
  @IsUUID()
  flowId!: string;

  @ApiProperty({ enum: RunTriggerENUM, enumName: 'RunTriggerENUM', description: 'How this run was initiated', example: RunTriggerENUM.API })
  @IsEnum(RunTriggerENUM)
  triggeredBy!: RunTriggerENUM;

  @ApiPropertyOptional({ description: 'User who initiated this run', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' })
  @IsUUID()
  @IsOptional()
  actorUserId?: string;

  @ApiPropertyOptional({ enum: RunPriorityTierENUM, enumName: 'RunPriorityTierENUM', description: 'Priority queue tier override; defaults to org tier' })
  @IsEnum(RunPriorityTierENUM)
  @IsOptional()
  priorityTier?: RunPriorityTierENUM;

  @ApiPropertyOptional({ description: 'Input payload for the run', example: {}, type: 'object', additionalProperties: true })
  @IsObject()
  @IsOptional()
  @MaxJsonSize(512 * 1024)
  inputs?: object;

  @ApiPropertyOptional({ description: 'Per-run timeout in seconds; clamped to global ceiling. DTO hard cap: 86400 (1 day).', example: 600, type: Number })
  @IsInt()
  @Min(1)
  @Max(86400)
  @IsOptional()
  timeoutSeconds?: number;

  @ApiPropertyOptional({ description: 'Maximum retry attempts (including the first). DTO hard cap: 10.', example: 3, type: Number })
  @IsInt()
  @Min(1)
  @Max(10)
  @IsOptional()
  maxRetries?: number;

  @ApiPropertyOptional({ description: 'Original FlowRun this is a manual rerun of', example: null, type: String, format: 'uuid' })
  @IsUUID()
  @IsOptional()
  parentFlowRunId?: string;

  @ApiPropertyOptional({ description: 'Trigger that initiated this run; null for manual / API / scheduled runs.', example: null, type: String, format: 'uuid' })
  @IsUUID()
  @IsOptional()
  triggerId?: string | null;
}
