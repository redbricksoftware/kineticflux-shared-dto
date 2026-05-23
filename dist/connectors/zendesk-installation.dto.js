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
exports.ZendeskInstallationDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
class ZendeskInstallationDTO {
    zendeskInstallationId;
    organizationId;
    subdomain;
    scopes;
    obtainedAt;
    lastRefreshedAt;
    createdAt;
    updatedAt;
}
exports.ZendeskInstallationDTO = ZendeskInstallationDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Zendesk installation primary key (UUID v7).',
        example: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], ZendeskInstallationDTO.prototype, "zendeskInstallationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Owning organization id.',
        example: '11111111-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], ZendeskInstallationDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Zendesk account subdomain (e.g., "acmeinc" from acmeinc.zendesk.com).',
        example: 'acmeinc',
        type: String,
    }),
    __metadata("design:type", String)
], ZendeskInstallationDTO.prototype, "subdomain", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Comma-separated list of scopes granted (e.g., "read write").',
        example: 'read write',
        type: String,
    }),
    __metadata("design:type", String)
], ZendeskInstallationDTO.prototype, "scopes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ISO 8601 timestamp when the tokens were initially obtained.',
        example: '2026-05-22T12:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", String)
], ZendeskInstallationDTO.prototype, "obtainedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ISO 8601 timestamp when the refresh token was last rotated. Null if never refreshed.',
        example: '2026-05-25T10:30:00.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    __metadata("design:type", Object)
], ZendeskInstallationDTO.prototype, "lastRefreshedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ISO 8601 timestamp when the installation was created.',
        example: '2026-05-22T12:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", String)
], ZendeskInstallationDTO.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ISO 8601 timestamp of the most recent update.',
        example: '2026-05-25T10:30:00.000Z',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", String)
], ZendeskInstallationDTO.prototype, "updatedAt", void 0);
