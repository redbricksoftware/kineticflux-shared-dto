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
exports.PaylocityOAuth2CredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials supplied by the user in the Paylocity connector modal.
 *
 * Paylocity Web Link API uses server-to-server OAuth2 (client_credentials grant) with a
 * FIXED token endpoint — there is NO browser-based authorization-code flow and NO
 * per-customer subdomain. The user pastes three values:
 *   - companyId    — Paylocity company identifier assigned at onboarding (e.g. "12345" or
 *                    an alphanumeric code). Determines the `{companyId}` path parameter on
 *                    every API call. Non-secret, stored on instance.metadata.
 *   - clientId     — OAuth2 client ID for the Paylocity Web Link API application.
 *                    Non-secret, stored on instance.metadata.
 *   - clientSecret — OAuth2 client secret for the application (sensitive; stored in Vault).
 *
 * Token endpoint (HTTP Basic with clientId:clientSecret):
 *   `POST https://api.paylocity.com/IdentityServer/connect/token`
 *   Body: `grant_type=client_credentials&scope=WebLinkAPI`
 *
 * NOTE: `accessToken` is intentionally absent from this DTO. Tokens are minted JIT at
 * test time and at every flow run — they are never persisted in Vault.
 *
 * Vault stores only: `{ clientSecret }`.
 * Instance metadata stores: `{ companyId, clientId }`.
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'PAYLOCITY_OAUTH2', creds: { companyId, clientId, clientSecret, accessToken } }`.
 *
 * API base: `https://api.paylocity.com/api/v2/`
 * Docs: https://developer.paylocity.com/integrations/reference/
 */
class PaylocityOAuth2CredentialsDTO {
    companyId;
    clientId;
    clientSecret;
}
exports.PaylocityOAuth2CredentialsDTO = PaylocityOAuth2CredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Paylocity company identifier assigned at onboarding. Typically a numeric or alphanumeric ' +
            'code (e.g. "12345"). Used as the {companyId} path parameter on every API call. ' +
            'Find it in Paylocity under Company Setup or from your Paylocity implementation contact.',
        example: '123456',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 50),
    (0, class_validator_1.Matches)(/^[A-Za-z0-9]+$/, {
        message: 'companyId must contain only alphanumeric characters (A–Z, a–z, 0–9)',
    }),
    __metadata("design:type", String)
], PaylocityOAuth2CredentialsDTO.prototype, "companyId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'OAuth2 client ID for the Paylocity Web Link API application. ' +
            'Obtain from Paylocity Support after requesting API access.',
        example: 'abc123clientid',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 200),
    __metadata("design:type", String)
], PaylocityOAuth2CredentialsDTO.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'OAuth2 client secret for the Paylocity Web Link API application (sensitive — stored in Vault). ' +
            'Obtain from Paylocity Support alongside the client ID.',
        example: 'super-secret-client-secret-value',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 300),
    __metadata("design:type", String)
], PaylocityOAuth2CredentialsDTO.prototype, "clientSecret", void 0);
