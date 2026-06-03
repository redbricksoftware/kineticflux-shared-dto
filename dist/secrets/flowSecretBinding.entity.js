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
import { Column, Entity, Index, JoinColumn, ManyToOne, Unique, } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { Flow } from '../runs/flow.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { SecretRef } from './secretRef.entity.js';
let FlowSecretBinding = class FlowSecretBinding {
    flowSecretBindingId;
    // Denormalized from flows.organizationId. Populated on insert and kept in
    // sync via the rebuildBindings flow path; flows are not reassigned across
    // orgs, so no UPDATE trigger is needed. Required so the row carries its own
    // tenant scope (matches the project-wide rule: every tenant entity has
    // organizationId) and so the MissingOrgFilter guard can verify reads/writes.
    organizationId;
    organization;
    flowId;
    flow;
    nodeId;
    secretRefId;
    secretRef;
    fieldPath;
    standardFields;
};
__decorate([
    ApiProperty({
        description: 'Flow secret binding primary key (UUID v4).',
        example: 'aa11bb22-cc33-dd44-ee55-ff6677889900',
        type: String,
        format: 'uuid',
    }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], FlowSecretBinding.prototype, "flowSecretBindingId", void 0);
__decorate([
    ApiProperty({
        description: 'Owning organization id (denormalized from Flow.organizationId for tenant scoping).',
        example: '11111111-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
    }),
    Index(),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], FlowSecretBinding.prototype, "organizationId", void 0);
__decorate([
    ManyToOne(() => Organization, { nullable: false }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], FlowSecretBinding.prototype, "organization", void 0);
__decorate([
    ApiProperty({
        description: 'Flow that contains the binding.',
        example: '22222222-3333-4444-5555-666666666666',
        type: String,
        format: 'uuid',
    })
    // M5: no standalone @Index — @Unique(['flowId','nodeId','fieldPath']) provides a
    // flowId-prefix btree that serves flowId lookups and the CASCADE delete-check.
    ,
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], FlowSecretBinding.prototype, "flowId", void 0);
__decorate([
    ManyToOne(() => Flow, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' }),
    __metadata("design:type", Object)
], FlowSecretBinding.prototype, "flow", void 0);
__decorate([
    ApiProperty({
        description: 'xyflow node id within Flow.data that holds the secret reference.',
        example: 'node-1234',
        type: String,
    }),
    Column({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], FlowSecretBinding.prototype, "nodeId", void 0);
__decorate([
    ApiProperty({
        description: 'SecretRef referenced by this node/field pair.',
        example: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
    })
    // M5: no standalone @Index — IX_flow_secret_bindings_secretRef_flow
    // (secretRefId, flowId) provides a secretRefId-prefix btree that serves
    // secretRefId lookups and the RESTRICT delete-check.
    ,
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], FlowSecretBinding.prototype, "secretRefId", void 0);
__decorate([
    ManyToOne(() => SecretRef, { nullable: false, onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'secretRefId', referencedColumnName: 'secretRefId' }),
    __metadata("design:type", Object)
], FlowSecretBinding.prototype, "secretRef", void 0);
__decorate([
    ApiProperty({
        description: 'Dotted field path inside the node component inputs that holds the secret ref.',
        example: 'inputs.apiKey',
        type: String,
    }),
    Column({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], FlowSecretBinding.prototype, "fieldPath", void 0);
__decorate([
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], FlowSecretBinding.prototype, "standardFields", void 0);
FlowSecretBinding = __decorate([
    Index('IX_flow_secret_bindings_secretRef_flow', ['secretRefId', 'flowId']),
    Unique('UQ_flow_secret_bindings_flow_node_field', ['flowId', 'nodeId', 'fieldPath']),
    Entity('flow_secret_bindings')
], FlowSecretBinding);
export { FlowSecretBinding };
