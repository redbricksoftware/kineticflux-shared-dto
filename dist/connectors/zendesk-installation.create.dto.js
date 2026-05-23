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
exports.CreateZendeskInstallationDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateZendeskInstallationDTO {
    subdomain;
    accessTokenRefId;
    refreshTokenRefId;
    scopes;
    obtainedAt;
}
exports.CreateZendeskInstallationDTO = CreateZendeskInstallationDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Zendesk account subdomain (e.g., "acmeinc" from acmeinc.zendesk.com). Must be lowercase alphanumeric with optional hyphens, 1-63 characters.',
        example: 'acmeinc',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$|^[a-z0-9]$/, {
        message: 'subdomain must be lowercase alphanumeric with optional hyphens, 1-63 characters',
    }),
    __metadata("design:type", String)
], CreateZendeskInstallationDTO.prototype, "subdomain", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Reference to the SecretRef row holding the encrypted access token. Required and immutable.',
        example: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
    }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateZendeskInstallationDTO.prototype, "accessTokenRefId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Reference to the SecretRef row holding the encrypted refresh token. Required and immutable (OAuth-only).',
        example: '8e5e3b4c-0c2e-5b4c-9f3f-1b2c3d4e5f60',
        type: String,
        format: 'uuid',
    }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateZendeskInstallationDTO.prototype, "refreshTokenRefId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Comma-separated list of scopes granted by the OAuth token (e.g., "read write").',
        example: 'read write',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateZendeskInstallationDTO.prototype, "scopes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ISO 8601 timestamp when the tokens were initially obtained.',
        example: '2026-05-22T12:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    (0, class_validator_1.IsISO8601)(),
    __metadata("design:type", String)
], CreateZendeskInstallationDTO.prototype, "obtainedAt", void 0);
