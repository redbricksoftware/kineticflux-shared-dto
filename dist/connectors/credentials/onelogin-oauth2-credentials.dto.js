var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsString, Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
/**
 * Credentials supplied by the user in the OneLogin connector modal.
 *
 * OneLogin uses server-to-server OAuth2 (client_credentials grant) with a
 * per-tenant subdomain that drives both the token endpoint and the API base URL.
 * The user provides three values:
 *   - subdomain    — tenant subdomain (e.g. `acme` for acme.onelogin.com).
 *                    Non-secret, stored on instance.metadata.
 *   - clientId     — OneLogin API client ID (non-secret, stored on instance.metadata).
 *   - clientSecret — OneLogin API client secret (sensitive; stored in Vault only).
 *
 * Token endpoint (HTTP Basic with clientId:clientSecret, JSON body):
 *   `POST https://{subdomain}.onelogin.com/auth/oauth2/v2/token`
 *   Headers: `Authorization: Basic base64("{clientId}:{clientSecret}")`
 *   Body:    `{"grant_type":"client_credentials"}`
 *
 * API base: `https://{subdomain}.onelogin.com`
 * Bearer format: `Authorization: Bearer {accessToken}` on all API calls.
 *
 * SSRF guard: `subdomain` MUST match `/^[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$/i`
 * (or single-segment alphanumeric ≥2 chars) before being embedded in any URL.
 * This check is enforced at BOTH the class-validator DTO layer (here) AND inside
 * the runner's URL helpers (defense-in-depth).
 *
 * NOTE: `accessToken` is intentionally absent from this DTO. Tokens are minted
 * JIT at test time and at every flow run — they are never persisted in Vault.
 *
 * Vault stores only: `{ clientSecret }`.
 * Instance metadata stores: `{ subdomain, clientId }`.
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'ONELOGIN_OAUTH2', creds: { subdomain, clientId, clientSecret, accessToken } }`.
 *
 * Docs: https://developers.onelogin.com/api-docs/1/oauth20-tokens/generate-tokens-2
 */
export class OneloginOAuth2CredentialsDTO {
    subdomain;
    clientId;
    clientSecret;
}
__decorate([
    ApiProperty({
        description: 'Your OneLogin subdomain. For example, if your OneLogin URL is ' +
            'acme.onelogin.com, enter `acme`. Must contain only letters, numbers, ' +
            'and hyphens (and cannot start or end with a hyphen).',
        example: 'acme',
    }),
    IsString(),
    Length(2, 64),
    Matches(/^[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$|^[a-z0-9]{2}$/i, {
        message: 'subdomain must start and end with a letter or number, and contain only ' +
            'letters, numbers, and hyphens (2–64 chars total).',
    }),
    __metadata("design:type", String)
], OneloginOAuth2CredentialsDTO.prototype, "subdomain", void 0);
__decorate([
    ApiProperty({
        description: 'OneLogin API client ID. Obtain from OneLogin Developers → API Credentials.',
        example: 'abc123def456-0000-0000-0000-0000000000aa',
    }),
    IsString(),
    Length(4, 256),
    __metadata("design:type", String)
], OneloginOAuth2CredentialsDTO.prototype, "clientId", void 0);
__decorate([
    ApiProperty({
        description: 'OneLogin API client secret (sensitive — stored in Vault). ' +
            'Obtain alongside the Client ID from OneLogin Developers → API Credentials.',
        example: 'super-secret-client-secret-value',
    }),
    IsString(),
    Length(8, 512),
    __metadata("design:type", String)
], OneloginOAuth2CredentialsDTO.prototype, "clientSecret", void 0);
