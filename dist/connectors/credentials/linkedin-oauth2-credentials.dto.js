var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsOptional, IsString, Length, Matches } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
/**
 * LinkedIn OAuth2 credential — three-field Vault shape (personId + accessToken +
 * optional refreshToken). personId is the LinkedIn member identifier discovered
 * via `GET https://api.linkedin.com/v2/userinfo` immediately after the token
 * exchange. The `sub` field from the OIDC userinfo response IS the member URN
 * (e.g. `urn:li:person:abc123`); the `urn:li:person:` prefix is stripped to
 * store the bare personId. The full URN is reconstructed at runtime as
 * `urn:li:person:${personId}` for API calls that require it.
 *
 * Access token lifetime: ~60 days for standard sign-in OAuth2. Standard
 * sign-in OAuth2 does NOT issue refresh tokens; Marketing Developer Platform
 * (MDP) partners may receive them. refreshToken is therefore optional.
 *
 * Resolved envelope:
 * `{ authType: 'LINKEDIN_OAUTH2', creds: { personId, accessToken, refreshToken? } }`.
 */
export class LinkedinOAuth2CredentialsDTO {
    personId;
    accessToken;
    // Refresh token is optional — LinkedIn standard sign-in OAuth2 does NOT issue
    // refresh tokens. Marketing Developer Platform partners receive them.
    refreshToken;
}
__decorate([
    ApiProperty({
        description: 'LinkedIn member identifier (bare, without the urn:li:person: prefix). Discovered via GET /v2/userinfo immediately after token exchange.',
        example: 'abc123XYZ',
    }),
    IsString(),
    Matches(/^[A-Za-z0-9_-]{4,50}$/, { message: 'personId must be a LinkedIn member id' }),
    __metadata("design:type", String)
], LinkedinOAuth2CredentialsDTO.prototype, "personId", void 0);
__decorate([
    ApiProperty({
        description: 'LinkedIn OAuth2 access token. Valid for ~60 days for standard sign-in OAuth2. Sent as Bearer token on every API call.',
        example: '••••',
    }),
    IsString(),
    Length(20, 4096),
    __metadata("design:type", String)
], LinkedinOAuth2CredentialsDTO.prototype, "accessToken", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'LinkedIn OAuth2 refresh token. Only issued to Marketing Developer Platform (MDP) partners — not present for standard sign-in OAuth2.',
        example: '••••',
    }),
    IsOptional(),
    IsString(),
    Length(20, 4096),
    __metadata("design:type", String)
], LinkedinOAuth2CredentialsDTO.prototype, "refreshToken", void 0);
