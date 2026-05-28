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
exports.SfmcOAuth2CredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials supplied by the user in the Salesforce Marketing Cloud (SFMC)
 * connector modal.
 *
 * SFMC uses server-to-server OAuth2 (client_credentials grant) — there is NO
 * browser-based authorization-code flow. The user pastes three values:
 *   - subdomain    — TSSD (Tenant-Specific Subdomain), e.g. `mc0123456789`.
 *                    Determines the per-tenant auth endpoint and is validated
 *                    upfront against `/^mc[a-z0-9]+$/i` to prevent SSRF via
 *                    arbitrary host injection.
 *   - clientId     — Installed-package client ID (non-secret, displayed in modal).
 *   - clientSecret — Installed-package client secret (sensitive; stored in Vault).
 *
 * NOTE: `accessToken` and `restInstanceUrl` are intentionally absent from this
 * DTO. On every token exchange the SFMC auth endpoint returns a `rest_instance_url`
 * that MUST be used for subsequent REST API calls — it is per-tenant and may differ
 * from the subdomain-derived URL. Both are minted/discovered JIT at test time and at
 * every flow run — they are never persisted in Vault.
 *
 * Vault stores only: `{ clientSecret }`.
 * Instance metadata stores: `{ subdomain, clientId }`.
 *
 * Auth endpoint:
 *   `POST https://{subdomain}.auth.marketingcloudapis.com/v2/token`
 *   Body: `grant_type=client_credentials&client_id={clientId}&client_secret={clientSecret}`
 *
 * Token response fields used:
 *   - `access_token`      — Bearer token for API calls
 *   - `rest_instance_url` — Tenant REST API base URL (drives all component calls)
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'SFMC_OAUTH2', creds: { subdomain, clientId, clientSecret, accessToken, restInstanceUrl } }`.
 *
 * Docs: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/access-token-s2s.html
 */
class SfmcOAuth2CredentialsDTO {
    subdomain;
    clientId;
    clientSecret;
}
exports.SfmcOAuth2CredentialsDTO = SfmcOAuth2CredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'SFMC Tenant-Specific Subdomain (TSSD) — the per-tenant identifier that forms the auth endpoint URL. ' +
            'Starts with "mc" followed by alphanumeric characters (e.g. mc0123456789). ' +
            'Found in Setup → Company Settings → Account Details under "Tenant Specific Mid" or ' +
            '"Authentication Base URI" (strip the leading "https://" and trailing ".auth.marketingcloudapis.com").',
        example: 'mc0123456789',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 30),
    (0, class_validator_1.Matches)(/^mc[a-z0-9]+$/i, {
        message: 'subdomain must start with "mc" followed by alphanumeric characters only (e.g. mc0123456789)',
    }),
    __metadata("design:type", String)
], SfmcOAuth2CredentialsDTO.prototype, "subdomain", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Client ID for the SFMC installed package. ' +
            'Found in Setup → Apps → Installed Packages → your package → API Integration.',
        example: 'a1b2c3d4e5f6g7h8i9j0klmno',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 200),
    __metadata("design:type", String)
], SfmcOAuth2CredentialsDTO.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Client Secret for the SFMC installed package (sensitive — stored in Vault). ' +
            'Found alongside the Client ID in Setup → Apps → Installed Packages → your package.',
        example: 'AbCdEfGhIjKlMnOpQrStUvWxYz0123456789',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 300),
    __metadata("design:type", String)
], SfmcOAuth2CredentialsDTO.prototype, "clientSecret", void 0);
