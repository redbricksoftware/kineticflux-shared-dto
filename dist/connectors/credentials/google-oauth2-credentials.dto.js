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
exports.GoogleOAuth2CredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Resolved credentials for a Google ConnectorInstance (authType=GOOGLE_OAUTH2).
 *
 * Stored to Vault when the OAuth popup callback completes, or when the user
 * pastes a BYO Google Cloud project credential through the JSON-paste fallback
 * (svc performs a one-shot refresh→access exchange before persisting so
 * grantedScopes is always populated). The `accessToken` + `accessTokenExpiresAt`
 * pair is best-effort caching — the runner refreshes from `refreshToken` on
 * miss, so callers should never assume the access token is still valid.
 *
 * `grantedScopes` is the source of truth for what the user actually consented
 * to. The runner checks `component.requiredScopes ⊆ grantedScopes` before
 * invoking build() and throws MissingScopesError with the diff if not.
 *
 * Spec: docs/superpowers/specs/2026-05-16-connectors-settings-redesign.md §5 Phase 7
 */
class GoogleOAuth2CredentialsDTO {
    refreshToken;
    clientId;
    clientSecret;
    accessToken;
    accessTokenExpiresAt;
    grantedScopes;
}
exports.GoogleOAuth2CredentialsDTO = GoogleOAuth2CredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'OAuth refresh token (long-lived). Used to mint fresh access tokens on demand.',
        example: '1//04abcdEFGHijklMNOPqrstuvWXyz_-1234567890',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(10),
    (0, class_validator_1.Length)(10, 4096),
    __metadata("design:type", String)
], GoogleOAuth2CredentialsDTO.prototype, "refreshToken", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'OAuth client ID that minted the refresh token. Optional — omitted for platform-OAuth instances (which use the deployment-wide GOOGLE_CLIENT_ID env). Set for BYO Google Cloud project instances where the runner must use the user-supplied client to refresh.',
        example: '123456789012-abc.apps.googleusercontent.com',
        nullable: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(10),
    __metadata("design:type", String)
], GoogleOAuth2CredentialsDTO.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'OAuth client secret paired with clientId. Optional — omitted for platform-OAuth instances. Set for BYO Google Cloud project instances. Always Vault-encrypted at rest.',
        example: 'GOCSPX-abc...xyz',
        nullable: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(10),
    __metadata("design:type", String)
], GoogleOAuth2CredentialsDTO.prototype, "clientSecret", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Cached OAuth access token (short-lived). Optional — the runner refreshes from refreshToken on miss.',
        example: 'ya29.A0AfH6SM...long-string...',
        nullable: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(10),
    __metadata("design:type", String)
], GoogleOAuth2CredentialsDTO.prototype, "accessToken", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ISO 8601 timestamp when the cached accessToken expires. Optional; ignored if accessToken is omitted.',
        example: '2026-05-17T12:34:56.000Z',
        nullable: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsISO8601)(),
    __metadata("design:type", String)
], GoogleOAuth2CredentialsDTO.prototype, "accessTokenExpiresAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Scopes the user actually granted at consent time. Authoritative for runtime requiredScopes ⊆ grantedScopes checks.',
        example: [
            'https://www.googleapis.com/auth/gmail.send',
            'https://www.googleapis.com/auth/drive.file',
        ],
        isArray: true,
        type: String,
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], GoogleOAuth2CredentialsDTO.prototype, "grantedScopes", void 0);
