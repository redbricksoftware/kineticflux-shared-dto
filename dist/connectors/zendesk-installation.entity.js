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
exports.ZendeskInstallation = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const decorators_1 = require("../shared/decorators");
const standardField_entity_1 = require("../shared/models/standardField.entity");
const organization_entity_1 = require("../auth/organization.entity");
const secretRef_entity_1 = require("../secrets/secretRef.entity");
let ZendeskInstallation = class ZendeskInstallation {
    zendeskInstallationId;
    organizationId;
    organization;
    subdomain;
    accessTokenRefId;
    accessTokenRef;
    refreshTokenRefId;
    refreshTokenRef;
    scopes;
    obtainedAt;
    lastRefreshedAt;
    standardFields;
};
exports.ZendeskInstallation = ZendeskInstallation;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Zendesk installation primary key (UUID v7).',
        example: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
    }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], ZendeskInstallation.prototype, "zendeskInstallationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Owning organization id.',
        example: '11111111-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
    }),
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ZendeskInstallation.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { nullable: false, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], ZendeskInstallation.prototype, "organization", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Zendesk account subdomain (e.g., "acmeinc" from acmeinc.zendesk.com).',
        example: 'acmeinc',
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: false }),
    __metadata("design:type", String)
], ZendeskInstallation.prototype, "subdomain", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Reference to the SecretRef row holding the encrypted access token.',
        example: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ZendeskInstallation.prototype, "accessTokenRefId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => secretRef_entity_1.SecretRef, { nullable: false, onDelete: 'RESTRICT' }),
    (0, typeorm_1.JoinColumn)({ name: 'accessTokenRefId', referencedColumnName: 'secretRefId' }),
    __metadata("design:type", Object)
], ZendeskInstallation.prototype, "accessTokenRef", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Reference to the SecretRef row holding the encrypted refresh token.',
        example: '8e5e3b4c-0c2e-5b4c-9f3f-1b2c3d4e5f60',
        type: String,
        format: 'uuid',
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ZendeskInstallation.prototype, "refreshTokenRefId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => secretRef_entity_1.SecretRef, { nullable: false, onDelete: 'RESTRICT' }),
    (0, typeorm_1.JoinColumn)({ name: 'refreshTokenRefId', referencedColumnName: 'secretRefId' }),
    __metadata("design:type", Object)
], ZendeskInstallation.prototype, "refreshTokenRef", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Comma-separated list of scopes granted (e.g., "read write").',
        example: 'read write',
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 512, nullable: false }),
    __metadata("design:type", String)
], ZendeskInstallation.prototype, "scopes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Timestamp when the tokens were initially obtained.',
        example: '2026-05-08T13:24:00.000Z',
        type: String,
        format: 'date-time',
    }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: false }),
    __metadata("design:type", Date)
], ZendeskInstallation.prototype, "obtainedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Timestamp when the refresh token was last rotated. Null if never refreshed.',
        example: '2026-05-15T10:30:00.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], ZendeskInstallation.prototype, "lastRefreshedAt", void 0);
__decorate([
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], ZendeskInstallation.prototype, "standardFields", void 0);
exports.ZendeskInstallation = ZendeskInstallation = __decorate([
    (0, typeorm_1.Index)('IX_zendesk_installations_org', ['organizationId']),
    (0, typeorm_1.Entity)('zendesk_installations')
], ZendeskInstallation);
