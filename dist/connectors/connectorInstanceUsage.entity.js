var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty } from '@nestjs/swagger';
import { Column, Entity, Index, JoinColumn, ManyToOne, Unique } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { Flow } from '../runs/flow.entity.js';
import { FlowVersion } from '../runs/flowVersion.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { ConnectorInstance } from './connectorInstance.entity.js';
let ConnectorInstanceUsage = class ConnectorInstanceUsage {
    connectorInstanceUsageId;
    organizationId;
    organization;
    connectorInstanceId;
    connectorInstance;
    flowId;
    flow;
    flowVersionId;
    flowVersion;
    vertexId;
    vertexName;
    standardFields;
};
__decorate([
    ApiProperty({
        description: 'Connector instance usage primary key (UUID v7).',
        example: 'aa11bb22-cc33-dd44-ee55-ff6677889900',
        type: String,
        format: 'uuid',
    }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], ConnectorInstanceUsage.prototype, "connectorInstanceUsageId", void 0);
__decorate([
    ApiProperty({
        description: 'Owning organization id (denormalized from ConnectorInstance.organizationId for tenant scoping).',
        example: '11111111-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
    }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ConnectorInstanceUsage.prototype, "organizationId", void 0);
__decorate([
    ManyToOne(() => Organization, { nullable: false }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], ConnectorInstanceUsage.prototype, "organization", void 0);
__decorate([
    ApiProperty({
        description: 'Connector instance referenced by the vertex.',
        example: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
    })
    // M2: index the RESTRICT FK to connector_instances — delete-check + the
    // "where is this instance used" reverse lookup. The (organizationId,
    // connectorInstanceId) composite leads with org, so it can't serve this.
    ,
    Index(),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ConnectorInstanceUsage.prototype, "connectorInstanceId", void 0);
__decorate([
    ManyToOne(() => ConnectorInstance, { nullable: false, onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'connectorInstanceId', referencedColumnName: 'connectorInstanceId' }),
    __metadata("design:type", Object)
], ConnectorInstanceUsage.prototype, "connectorInstance", void 0);
__decorate([
    ApiProperty({
        description: 'Flow that contains the vertex.',
        example: '22222222-3333-4444-5555-666666666666',
        type: String,
        format: 'uuid',
    })
    // M2: index the CASCADE FK to flows so deleting a flow doesn't seq-scan this
    // table on the cascade.
    ,
    Index(),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ConnectorInstanceUsage.prototype, "flowId", void 0);
__decorate([
    ManyToOne(() => Flow, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' }),
    __metadata("design:type", Object)
], ConnectorInstanceUsage.prototype, "flow", void 0);
__decorate([
    ApiProperty({
        description: 'Flow version that contains the vertex. Junction rows are immutable per version — a new draft save inserts new rows.',
        example: '33333333-4444-5555-6666-777777777777',
        type: String,
        format: 'uuid',
    }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ConnectorInstanceUsage.prototype, "flowVersionId", void 0);
__decorate([
    ManyToOne(() => FlowVersion, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'flowVersionId', referencedColumnName: 'flowVersionId' }),
    __metadata("design:type", Object)
], ConnectorInstanceUsage.prototype, "flowVersion", void 0);
__decorate([
    ApiProperty({
        description: 'xyflow node id of the vertex that references the connector instance.',
        example: 'node-1234',
        type: String,
    }),
    Column({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], ConnectorInstanceUsage.prototype, "vertexId", void 0);
__decorate([
    ApiProperty({
        description: 'Vertex display label (data.label) captured at sync time; falls back to vertexId when label is absent.',
        example: 'S3 Upload',
        type: String,
    }),
    Column({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], ConnectorInstanceUsage.prototype, "vertexName", void 0);
__decorate([
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], ConnectorInstanceUsage.prototype, "standardFields", void 0);
ConnectorInstanceUsage = __decorate([
    Index('IX_connector_instance_usages_org_instance', ['organizationId', 'connectorInstanceId'])
    // M5: standalone (flowVersionId) dropped — @Unique(['flowVersionId','vertexId','connectorInstanceId'])
    // provides a flowVersionId-prefix btree that serves lookups + the CASCADE delete-check.
    // One step can use several connections: a RAG step has one for the embedding and one for the store.
    ,
    Unique('UQ_connector_instance_usages_version_vertex_instance', ['flowVersionId', 'vertexId', 'connectorInstanceId']),
    Entity('connector_instance_usages')
], ConnectorInstanceUsage);
export { ConnectorInstanceUsage };
