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
exports.MarketoOAuth2CredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials supplied by the user in the Marketo Engage connector modal.
 *
 * Marketo uses server-to-server OAuth2 (client_credentials grant) — there
 * is NO browser-based authorization-code flow. The user pastes three values:
 *   - munchkinId   — per-customer identifier that determines the API base URL
 *                    (`https://{munchkinId}.mktorest.com/`). Format: `123-ABC-456`.
 *   - clientId     — OAuth2 client ID from Marketo Admin → LaunchPoint service.
 *   - clientSecret — OAuth2 client secret (sensitive; stored in Vault only).
 *
 * NOTE: `accessToken` is intentionally absent from this DTO. It is minted JIT
 * by svc during `testCredentials` and by the runner during `resolveCredentials`
 * via `GET /identity/oauth/token?grant_type=client_credentials&...`. The token
 * is never persisted in Vault.
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'MARKETO_OAUTH2', creds: { munchkinId, clientId, clientSecret, accessToken } }`.
 *
 * Spec: Marketo REST API Authentication
 * https://developers.marketo.com/rest-api/authentication/
 */
class MarketoOAuth2CredentialsDTO {
    munchkinId;
    clientId;
    clientSecret;
}
exports.MarketoOAuth2CredentialsDTO = MarketoOAuth2CredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Marketo Munchkin ID — the per-customer identifier that forms the API base URL. ' +
            'Format: 3 digits, dash, 3 uppercase letters, dash, 3 digits (e.g. 123-ABC-456). ' +
            'Found in Marketo Admin → Integration → Munchkin.',
        example: '123-ABC-456',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^[0-9]{3}-[A-Z]{3}-[0-9]{3}$/, {
        message: 'munchkinId must be in 123-ABC-456 format (3 digits, dash, 3 uppercase letters, dash, 3 digits)',
    }),
    __metadata("design:type", String)
], MarketoOAuth2CredentialsDTO.prototype, "munchkinId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'OAuth2 client ID for the Marketo LaunchPoint service. ' +
            'Found in Marketo Admin → Integration → LaunchPoint → View Details.',
        example: 'a1b2c3d4-1234-5678-abcd-ef0123456789',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(20, 200),
    __metadata("design:type", String)
], MarketoOAuth2CredentialsDTO.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'OAuth2 client secret for the Marketo LaunchPoint service (sensitive — stored in Vault). ' +
            'Found in Marketo Admin → Integration → LaunchPoint → View Details.',
        example: 'abcdef1234567890abcdef1234567890',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(20, 200),
    __metadata("design:type", String)
], MarketoOAuth2CredentialsDTO.prototype, "clientSecret", void 0);
