var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { FlowRun } from '../runs/flowRun.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { DestinationKindENUM } from '../shared/enums/destination-kind.enum.js';
/**
 * Durable metadata row created after the runner writes artifact bytes to a
 * destination. One row per file produced by a component vertex in a single run.
 *
 * Bytes are NEVER stored in Postgres. Even small files go to the destination —
 * keeping the row uniform across `destinationKind` is more valuable than the
 * size win.
 *
 * `destinationRef` is denormalized — it captures bucket/host/port at write
 * time so a later credentials change or connector deletion does not break
 * artifact metadata.
 *
 * Indexes:
 *   run_artifact_org_run_idx     (organizationId, flowRunId) — list-for-run
 *   run_artifact_org_created_idx (organizationId, createdAt DESC) — org-wide recency list
 *   run_artifact_expires_idx     (expiresAt) WHERE expiresAt IS NOT NULL — retention sweep
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-artifact-storage-design.md` §4
 */
let RunArtifact = class RunArtifact {
    runArtifactId;
    organizationId;
    organization;
    flowRunId;
    flowRun;
    vertexId;
    destinationKind;
    destinationRef;
    filename;
    mimeType;
    sizeBytes;
    checksum;
    createdAt;
    expiresAt;
    metadataJson;
    /**
     * How often the retention sweep of svc failed to delete the object, and when it may
     * try again (null: at any time). Internal to the sweep, so never loaded by default.
     */
    sweepAttempts;
    sweepRetryAt;
    standardFields;
};
__decorate([
    ApiProperty({
        description: 'Artifact primary key (UUID v7).',
        example: '018f1a2b-3c4d-7e5f-8a9b-0c1d2e3f4a5b',
        type: String,
        format: 'uuid',
    }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], RunArtifact.prototype, "runArtifactId", void 0);
__decorate([
    ApiProperty({
        description: 'Owning organization id. All reads are filtered by this column.',
        example: '11111111-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
    })
    // M5: no standalone @Index — both composites (organizationId, flowRunId) and
    // (organizationId, createdAt) lead with organizationId, covering org-only lookups.
    ,
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], RunArtifact.prototype, "organizationId", void 0);
__decorate([
    ManyToOne(() => Organization, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], RunArtifact.prototype, "organization", void 0);
__decorate([
    ApiProperty({
        description: 'FK to the FlowRun that produced this artifact.',
        example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10',
        type: String,
        format: 'uuid',
    }),
    Index(),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], RunArtifact.prototype, "flowRunId", void 0);
__decorate([
    ManyToOne(() => FlowRun, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'flowRunId', referencedColumnName: 'flowRunId' }),
    __metadata("design:type", Object)
], RunArtifact.prototype, "flowRun", void 0);
__decorate([
    ApiProperty({
        description: 'Author-assigned vertex id from the flow DAG that produced this artifact. NOT a UUID.',
        example: 'vertex-record-artifact-1',
        type: String,
    }),
    Column({ type: 'varchar', length: 64, nullable: false }),
    __metadata("design:type", String)
], RunArtifact.prototype, "vertexId", void 0);
__decorate([
    ApiProperty({
        description: 'Storage backend kind.',
        enum: DestinationKindENUM,
        enumName: 'DestinationKindENUM',
        example: DestinationKindENUM.S3,
    }),
    Column({
        type: 'enum',
        enum: DestinationKindENUM,
        enumName: 'destination_kind_enum',
        nullable: false,
    }),
    __metadata("design:type", String)
], RunArtifact.prototype, "destinationKind", void 0);
__decorate([
    ApiProperty({
        description: 'Denormalized destination snapshot captured at write time. Shape varies by destinationKind: ' +
            'S3 → { bucketKey, bucket, region, endpoint?, expirySeconds? }; ' +
            'SFTP → { remotePath, host, port }; ' +
            'LOCAL_FS → { localPath, runnerId, hostname }. ' +
            'connectorInstanceId is NOT stored here — the connector might be deleted, ' +
            'and artifact metadata should outlive the connector.',
        type: 'object',
        additionalProperties: true,
        example: { bucketKey: 'exports/run-1/output.csv', bucket: 'acme-kf', region: 'us-east-1' },
    }),
    Column({ type: 'jsonb', nullable: false }),
    __metadata("design:type", Object)
], RunArtifact.prototype, "destinationRef", void 0);
__decorate([
    ApiProperty({
        description: 'User-facing display name for the artifact (not necessarily the S3 key leaf).',
        example: 'orders-2026-05-08.csv',
        type: String,
    }),
    Column({ type: 'varchar', length: 255, nullable: false }),
    __metadata("design:type", String)
], RunArtifact.prototype, "filename", void 0);
__decorate([
    ApiProperty({
        description: 'MIME type of the artifact.',
        example: 'text/csv',
        type: String,
    }),
    Column({ type: 'varchar', length: 127, nullable: false }),
    __metadata("design:type", String)
], RunArtifact.prototype, "mimeType", void 0);
__decorate([
    ApiProperty({
        description: 'Total bytes written to the destination. bigint in Postgres; serialized as string.',
        example: 204800,
        type: Number,
    }),
    Column({ type: 'bigint', nullable: false }),
    __metadata("design:type", String)
], RunArtifact.prototype, "sizeBytes", void 0);
__decorate([
    ApiProperty({
        description: 'SHA-256 hex checksum of the artifact bytes, computed during streaming. Lowercase, 64 hex chars. ' +
            'NOT NULL from day one — we never had legacy data without a checksum.',
        example: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        type: String,
    }),
    Column({ type: 'varchar', length: 64, nullable: false }),
    __metadata("design:type", String)
], RunArtifact.prototype, "checksum", void 0);
__decorate([
    ApiProperty({
        description: 'When this artifact row was created.',
        example: '2026-05-08T13:24:00.000Z',
        type: String,
        format: 'date-time',
    }),
    CreateDateColumn({ type: 'timestamptz', name: 'createdAt' }),
    __metadata("design:type", Date)
], RunArtifact.prototype, "createdAt", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'When this artifact expires. S3 only — derived from Destination.expirySeconds. ' +
            'Null for SFTP and LOCAL_FS rows. The partial index run_artifact_expires_idx ' +
            'only covers rows where this column IS NOT NULL (i.e. S3 rows), keeping ' +
            'the daily retention sweep fast.',
        example: '2026-05-09T13:24:00.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    })
    // Partial index — TypeORM entity decorators do not support WHERE clauses.
    // The migration creates this index manually:
    //   CREATE INDEX run_artifact_expires_idx ON run_artifact (expires_at)
    //   WHERE expires_at IS NOT NULL;
    ,
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], RunArtifact.prototype, "expiresAt", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Component-supplied extra metadata (row count, page count, sourceFlowId, etc.). ' +
            'Capped at 8 KB at the application layer.',
        type: 'object',
        additionalProperties: true,
        example: { rowCount: 1024 },
        nullable: true,
    }),
    Column({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], RunArtifact.prototype, "metadataJson", void 0);
__decorate([
    Column({ type: 'int', nullable: false, default: 0, select: false }),
    __metadata("design:type", Number)
], RunArtifact.prototype, "sweepAttempts", void 0);
__decorate([
    Column({ type: 'timestamptz', nullable: true, select: false }),
    __metadata("design:type", Object)
], RunArtifact.prototype, "sweepRetryAt", void 0);
__decorate([
    ApiProperty({
        description: 'Standard audit fields (createdDate, updatedDate, modifiedByUser).',
        type: () => StandardFields,
    }),
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], RunArtifact.prototype, "standardFields", void 0);
RunArtifact = __decorate([
    Index('run_artifact_org_run_idx', ['organizationId', 'flowRunId']),
    Index('run_artifact_org_created_idx', ['organizationId', 'createdAt']),
    Entity('run_artifacts')
], RunArtifact);
export { RunArtifact };
