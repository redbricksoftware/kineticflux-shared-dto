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
exports.ZendeskApiTokenCredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials for a Zendesk ConnectorInstance (authType=ZENDESK_API_TOKEN).
 * Stored encrypted in ConnectorInstance.credsJson by the existing svc
 * machinery; resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'ZENDESK_API_TOKEN', creds: { subdomain, email, apiToken } }.
 *
 * subdomain + email are non-secret in principle but live in the Vault payload
 * alongside apiToken so the entire envelope rotates atomically when an admin
 * re-issues the token (which Zendesk does on a per-token basis — there is no
 * stable "credential id" to track separately).
 */
class ZendeskApiTokenCredentialsDTO {
    subdomain;
    email;
    apiToken;
}
exports.ZendeskApiTokenCredentialsDTO = ZendeskApiTokenCredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Zendesk subdomain — the "acme" in acme.zendesk.com. Lowercase letters, digits, and hyphens; must start and end alphanumeric; max 63 chars.',
        example: 'acmedev',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/, {
        message: 'subdomain must match ^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$ — no dots, ASCII only',
    }),
    (0, class_validator_1.Length)(1, 63),
    __metadata("design:type", String)
], ZendeskApiTokenCredentialsDTO.prototype, "subdomain", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Admin email associated with the API token.',
        example: 'admin@acme.com',
    }),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.Length)(3, 254),
    __metadata("design:type", String)
], ZendeskApiTokenCredentialsDTO.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Zendesk API token from Admin Center → Apps and integrations → APIs → Zendesk API → enable Token Access.',
        example: 'aBcDeFgHiJkLmNoPqRsTuVwXyZ0123456789AbCdEfGh',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(20, 2048),
    __metadata("design:type", String)
], ZendeskApiTokenCredentialsDTO.prototype, "apiToken", void 0);
