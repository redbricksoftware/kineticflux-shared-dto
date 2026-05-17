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
exports.GenericHttpOAuth2ClientCredentialsCredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials for a generic_http ConnectorInstance with authType=OAUTH2_CLIENT_CREDENTIALS.
 * Two-legged machine-to-machine OAuth2 client_credentials grant.
 *
 * svc persists clientId + clientSecret to Vault; tokenUrl + scopes go to
 * ConnectorInstance.metadata for display (tokenUrl is not sensitive but the
 * shape mirrors ADP's metadata placement for tokenUrl).
 *
 * Resolved at runtime into { vendor: 'generic_http', authType: 'OAUTH2_CLIENT_CREDENTIALS',
 * creds: { clientId, clientSecret, tokenUrl, scopes? } }.
 *
 * Spec: docs/superpowers/specs/2026-05-17-connectors-phase-4-http-request-design.md §2.4
 */
class GenericHttpOAuth2ClientCredentialsCredentialsDTO {
    clientId;
    clientSecret;
    tokenUrl;
    scopes;
}
exports.GenericHttpOAuth2ClientCredentialsCredentialsDTO = GenericHttpOAuth2ClientCredentialsCredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'OAuth2 client ID.',
        example: 'my-app-client-id',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 512),
    __metadata("design:type", String)
], GenericHttpOAuth2ClientCredentialsCredentialsDTO.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'OAuth2 client secret.',
        example: 'my-app-client-secret',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 1024),
    __metadata("design:type", String)
], GenericHttpOAuth2ClientCredentialsCredentialsDTO.prototype, "clientSecret", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'OAuth2 token endpoint URL. https-only.',
        example: 'https://auth.example.com/oauth/token',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsUrl)({ require_protocol: true, protocols: ['https'] }),
    __metadata("design:type", String)
], GenericHttpOAuth2ClientCredentialsCredentialsDTO.prototype, "tokenUrl", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Optional space-separated OAuth2 scopes.',
        example: 'read:users write:posts',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 4096),
    __metadata("design:type", String)
], GenericHttpOAuth2ClientCredentialsCredentialsDTO.prototype, "scopes", void 0);
