"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConnectorInstance = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const standardField_entity_1 = require("../shared/models/standardField.entity");
const organization_entity_1 = require("../auth/organization.entity");
const secretRef_entity_1 = require("../secrets/secretRef.entity");
const connector_entity_1 = require("./connector.entity");
let ConnectorInstance = class ConnectorInstance {
    connectorInstanceId;
    organizationId;
    organization;
    connectorId;
    connector;
    name;
    secretRefId;
    secretRef;
    enabled;
    lastUsedAt;
    metadata;
    standardFields;
};
exports.ConnectorInstance = ConnectorInstance;
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], ConnectorInstance.prototype, "connectorInstanceId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ConnectorInstance.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], ConnectorInstance.prototype, "organization", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ConnectorInstance.prototype, "connectorId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => connector_entity_1.Connector, { nullable: false, onDelete: 'RESTRICT' }),
    (0, typeorm_1.JoinColumn)({ name: 'connectorId', referencedColumnName: 'connectorId' }),
    __metadata("design:type", Object)
], ConnectorInstance.prototype, "connector", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: "User-facing instance name, e.g. 'Production Slack'" }),
    (0, typeorm_1.Column)({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], ConnectorInstance.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ format: 'uuid', description: 'Null only when connector authType = NONE' }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ConnectorInstance.prototype, "secretRefId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => secretRef_entity_1.SecretRef, { nullable: true, onDelete: 'RESTRICT' }),
    (0, typeorm_1.JoinColumn)({ name: 'secretRefId', referencedColumnName: 'secretRefId' }),
    __metadata("design:type", Object)
], ConnectorInstance.prototype, "secretRef", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Soft-disable: runs referencing a disabled instance fail at start' }),
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], ConnectorInstance.prototype, "enabled", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Updated by engine on first vertex referencing this instance per run' }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], ConnectorInstance.prototype, "lastUsedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Free-form per-vendor metadata (workspace ids, region, etc.)' }),
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], ConnectorInstance.prototype, "metadata", void 0);
__decorate([
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], ConnectorInstance.prototype, "standardFields", void 0);
exports.ConnectorInstance = ConnectorInstance = __decorate([
    (0, typeorm_1.Unique)('UQ_connector_instances_org_name', ['organizationId', 'name']),
    (0, typeorm_1.Index)('IX_connector_instances_org_connector', ['organizationId', 'connectorId']),
    (0, typeorm_1.Entity)('connector_instances')
], ConnectorInstance);
