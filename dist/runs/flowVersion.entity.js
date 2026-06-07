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
import { Column, Entity, Index, JoinColumn, ManyToOne, Unique, } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { User } from '../auth/user.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { Flow } from './flow.entity.js';
let FlowVersion = class FlowVersion {
    flowVersionId;
    organizationId;
    organization;
    flowId;
    // Circular flow ↔ flowVersion ref: the `() => Flow` thunk is called lazily by
    // TypeORM at metadata-build time, long after both modules finish evaluating.
    flow;
    versionNumber;
    data;
    flowInterface;
    publishedAt;
    createdByUserId;
    createdByUser;
    standardFields;
};
__decorate([
    ApiProperty({ description: 'Unique flow-version identifier', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], FlowVersion.prototype, "flowVersionId", void 0);
__decorate([
    ApiProperty({ description: 'Owning organization id', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' }),
    Index(),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], FlowVersion.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({ description: 'Owning organization (relation)', type: () => Organization }),
    ManyToOne(() => Organization, { nullable: false }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], FlowVersion.prototype, "organization", void 0);
__decorate([
    ApiProperty({ description: 'Owning flow id', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' })
    // M5: no standalone @Index — @Unique(['flowId','versionNumber']) already
    // provides a flowId-prefix btree, which serves flowId-only lookups and the
    // CASCADE delete-check. A second flowId index would be pure write amplification.
    ,
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], FlowVersion.prototype, "flowId", void 0);
__decorate([
    ManyToOne(() => Flow, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' }),
    __metadata("design:type", Object)
], FlowVersion.prototype, "flow", void 0);
__decorate([
    ApiProperty({ description: 'Monotonically-increasing version number per flow (1-based)', example: 1, type: Number }),
    Column({ type: 'integer', nullable: false }),
    __metadata("design:type", Number)
], FlowVersion.prototype, "versionNumber", void 0);
__decorate([
    ApiProperty({
        description: 'ReactFlow graph definition snapshot for this version: { nodes, edges, viewport }',
        type: 'object',
        additionalProperties: true,
        example: { nodes: [], edges: [], viewport: { x: 0, y: 0, zoom: 1 } },
    }),
    Column({ type: 'jsonb', nullable: false }),
    __metadata("design:type", Object)
], FlowVersion.prototype, "data", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Typed I/O contract derived from the FlowInputTrigger on save; null for legacy/non-callable versions.',
        type: 'object',
        additionalProperties: true,
        nullable: true,
    }),
    Column({ name: 'interface', type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], FlowVersion.prototype, "flowInterface", void 0);
__decorate([
    ApiProperty({ description: 'When this version was published; null for drafts', example: null, type: String, format: 'date-time', nullable: true }),
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], FlowVersion.prototype, "publishedAt", void 0);
__decorate([
    ApiProperty({ description: 'User id that authored this version', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], FlowVersion.prototype, "createdByUserId", void 0);
__decorate([
    ApiProperty({ description: 'User that authored this version (relation)', type: () => User }),
    ManyToOne(() => User, { nullable: false }),
    JoinColumn({ name: 'createdByUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], FlowVersion.prototype, "createdByUser", void 0);
__decorate([
    ApiProperty({ description: 'Standard audit fields (createdDate, updatedDate, createdBy, updatedBy)', type: () => StandardFields }),
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], FlowVersion.prototype, "standardFields", void 0);
FlowVersion = __decorate([
    Entity('flow_versions'),
    Unique(['flowId', 'versionNumber'])
], FlowVersion);
export { FlowVersion };
// ─── DTOs ────────────────────────────────────────────────────────────────────
export class FlowVersionRowDTO {
    flowVersionId;
    flowId;
    organizationId;
    versionNumber;
    publishedAt;
    createdByUserId;
    createdAt;
}
__decorate([
    ApiProperty({ description: 'Unique flow-version identifier', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], FlowVersionRowDTO.prototype, "flowVersionId", void 0);
__decorate([
    ApiProperty({ description: 'Owning flow id', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], FlowVersionRowDTO.prototype, "flowId", void 0);
__decorate([
    ApiProperty({ description: 'Owning organization id', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], FlowVersionRowDTO.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({ description: 'Monotonically-increasing version number per flow (1-based)', example: 1, type: Number }),
    __metadata("design:type", Number)
], FlowVersionRowDTO.prototype, "versionNumber", void 0);
__decorate([
    ApiPropertyOptional({ description: 'When this version was published; null for drafts', type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], FlowVersionRowDTO.prototype, "publishedAt", void 0);
__decorate([
    ApiProperty({ description: 'User id that authored this version', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], FlowVersionRowDTO.prototype, "createdByUserId", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Standard createdDate; ISO 8601', type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], FlowVersionRowDTO.prototype, "createdAt", void 0);
/** Returned by GET /versions/:versionId — adds the graph payload. */
export class FlowVersionDetailDTO extends FlowVersionRowDTO {
    data;
}
__decorate([
    ApiProperty({
        description: 'ReactFlow graph definition snapshot for this version',
        type: 'object',
        additionalProperties: true,
        example: { nodes: [], edges: [], viewport: { x: 0, y: 0, zoom: 1 } },
    }),
    __metadata("design:type", Object)
], FlowVersionDetailDTO.prototype, "data", void 0);
