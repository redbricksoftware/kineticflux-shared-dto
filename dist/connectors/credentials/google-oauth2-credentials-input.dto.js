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
exports.GoogleOAuth2CredentialsInputDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Input shape for the JSON-paste fallback when a deployment has not configured
 * the platform Google OAuth app (no GOOGLE_CLIENT_ID env). The user pastes
 * their own Google Cloud project's `client_id` + `client_secret` + a
 * pre-minted `refresh_token`; svc performs a one-shot refresh→access exchange
 * against Google's token endpoint, captures `grantedScopes` from the response,
 * and persists a full {@link GoogleOAuth2CredentialsDTO} to Vault.
 *
 * The platform OAuth-popup path does NOT use this DTO — it produces
 * {@link GoogleOAuth2CredentialsDTO} directly from the consent callback.
 *
 * Spec: docs/superpowers/specs/2026-05-16-connectors-settings-redesign.md §5 Phase 7
 */
class GoogleOAuth2CredentialsInputDTO {
    clientId;
    clientSecret;
    refreshToken;
}
exports.GoogleOAuth2CredentialsInputDTO = GoogleOAuth2CredentialsInputDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Google Cloud OAuth client ID (ends with .apps.googleusercontent.com).',
        example: '123456789012-abc...xyz.apps.googleusercontent.com',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(10),
    (0, class_validator_1.Length)(10, 256),
    __metadata("design:type", String)
], GoogleOAuth2CredentialsInputDTO.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Google Cloud OAuth client secret.',
        example: 'GOCSPX-abc...xyz',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(10),
    (0, class_validator_1.Length)(10, 256),
    __metadata("design:type", String)
], GoogleOAuth2CredentialsInputDTO.prototype, "clientSecret", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Refresh token minted via an external OAuth handshake (e.g. oauth2-playground or a one-off script).',
        example: '1//04abcdEFGHijklMNOPqrstuvWXyz_-1234567890',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(10),
    (0, class_validator_1.Length)(10, 4096),
    __metadata("design:type", String)
], GoogleOAuth2CredentialsInputDTO.prototype, "refreshToken", void 0);
