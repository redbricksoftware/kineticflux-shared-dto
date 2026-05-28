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
exports.CventOAuth2CredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials supplied by the user in the Cvent connector modal.
 *
 * Cvent uses server-to-server OAuth2 (client_credentials grant) with a
 * FIXED token endpoint — there is NO browser-based authorization-code flow and NO
 * per-customer subdomain. The user pastes two values:
 *   - clientId     — OAuth2 client ID for the Cvent API application.
 *                    Non-secret, stored on instance.metadata.
 *   - clientSecret — OAuth2 client secret for the application (sensitive; stored in Vault).
 *
 * Token endpoint (HTTP Basic with clientId:clientSecret):
 *   `POST https://api-platform.cvent.com/ea/oauth2/token`
 *   Body: `grant_type=client_credentials&scope=read_event_basic read_attendee_basic`
 *
 * NOTE: `accessToken` is intentionally absent from this DTO. Tokens are minted JIT at
 * test time and at every flow run — they are never persisted in Vault.
 *
 * Vault stores only: `{ clientSecret }`.
 * Instance metadata stores: `{ clientId }`.
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'CVENT_OAUTH2', creds: { clientId, clientSecret, accessToken } }`.
 *
 * API base: `https://api-platform.cvent.com/ea/`
 * Docs: https://developers.cvent.com/
 */
class CventOAuth2CredentialsDTO {
    clientId;
    clientSecret;
}
exports.CventOAuth2CredentialsDTO = CventOAuth2CredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'OAuth2 client ID for the Cvent API application. Obtain from the Cvent Developer Console ' +
            'after registering your application.',
        example: 'abc123clientid',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(8, 128),
    __metadata("design:type", String)
], CventOAuth2CredentialsDTO.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'OAuth2 client secret for the Cvent API application (sensitive — stored in Vault). ' +
            'Obtain from the Cvent Developer Console alongside the client ID.',
        example: 'super-secret-client-secret-value',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(8, 256),
    __metadata("design:type", String)
], CventOAuth2CredentialsDTO.prototype, "clientSecret", void 0);
