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
exports.CoupaOAuth2CredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials supplied by the user in the Coupa connector modal.
 *
 * Coupa uses server-to-server OAuth2 (client_credentials grant) with a
 * per-tenant instance subdomain that drives BOTH the token endpoint and the
 * API base URL. The user provides three values:
 *   - instanceName  — tenant subdomain (e.g. `acme` for acme.coupahost.com).
 *                     Non-secret, stored on instance.metadata.
 *   - clientId      — OAuth2 client ID for the Coupa API application.
 *                     Non-secret, stored on instance.metadata.
 *   - clientSecret  — OAuth2 client secret (sensitive; stored in Vault only).
 *
 * Token endpoint (HTTP Basic with clientId:clientSecret, form-encoded body):
 *   `POST https://{instanceName}.coupahost.com/oauth2/token`
 *   Body: `grant_type=client_credentials&scope=core.purchase_order.read core.supplier.read core.invoice.read core.user.read`
 *
 * API base: `https://{instanceName}.coupahost.com/api/`
 *
 * SSRF guard: `instanceName` MUST match `/^[a-z0-9][a-z0-9-]{1,62}[a-z0-9]$/i`
 * before being embedded in any URL. This check is enforced at BOTH the
 * class-validator DTO layer (here) AND inside the runner's `coupaInstanceUrl`
 * / `coupaTokenUrl` helpers (defense-in-depth).
 *
 * NOTE: `accessToken` is intentionally absent from this DTO. Tokens are minted JIT at
 * test time and at every flow run — they are never persisted in Vault.
 *
 * Vault stores only: `{ clientSecret }`.
 * Instance metadata stores: `{ instanceName, clientId }`.
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'COUPA_OAUTH2', creds: { instanceName, clientId, clientSecret, accessToken } }`.
 *
 * Docs: https://compass.coupa.com/en-us/products/product-documentation/integration-resources/integrate-with-coupa/oauth-2-0-authentication-for-the-coupa-api
 */
class CoupaOAuth2CredentialsDTO {
    instanceName;
    clientId;
    clientSecret;
}
exports.CoupaOAuth2CredentialsDTO = CoupaOAuth2CredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Your Coupa instance subdomain. For example, if your Coupa URL is ' +
            'acme.coupahost.com, enter `acme`. Must contain only letters, numbers, ' +
            'and hyphens (and cannot start or end with a hyphen).',
        example: 'acme',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(3, 64),
    (0, class_validator_1.Matches)(/^[a-z0-9][a-z0-9-]{1,62}[a-z0-9]$/i, {
        message: 'instanceName must start and end with a letter or number, and contain only ' +
            'letters, numbers, and hyphens (2–64 chars total).',
    }),
    __metadata("design:type", String)
], CoupaOAuth2CredentialsDTO.prototype, "instanceName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'OAuth2 client ID for your Coupa API application. Obtain from Coupa Setup → ' +
            'OAuth2/OpenID Connect Clients.',
        example: 'abc123-coupa-client-id',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(4, 256),
    __metadata("design:type", String)
], CoupaOAuth2CredentialsDTO.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'OAuth2 client secret for your Coupa API application (sensitive — stored in Vault). ' +
            'Obtain from Coupa Setup → OAuth2/OpenID Connect Clients alongside the client ID.',
        example: 'super-secret-client-secret-value',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(8, 512),
    __metadata("design:type", String)
], CoupaOAuth2CredentialsDTO.prototype, "clientSecret", void 0);
