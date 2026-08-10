var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsIn, IsOptional, IsString, Length } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
/**
 * Square OAuth2 authorization-code credential (payments / commerce).
 *
 * Users grant access via the browser OAuth flow. Square's token response
 * already carries `merchant_id`, so the only extra discovery call svc makes is
 * `GET /v2/locations` — used to record the seller's primary location, which
 * becomes the default `location_id` for components that need one and gives the
 * connection a human-readable name.
 *
 * Key facts:
 *   - Authorize URL: `{apiBase}/oauth2/authorize`
 *   - Token URL:     `{apiBase}/oauth2/token`
 *   - `apiBase` is `https://connect.squareup.com` (production) or
 *     `https://connect.squareupsandbox.com` (sandbox), chosen from a CLOSED
 *     two-entry map by `environment` — never string-interpolated, so there is
 *     no SSRF surface.
 *   - Access tokens expire after **30 days**.
 *   - Refresh tokens from the authorization-code flow are multi-use and do not
 *     expire until revoked. (The PKCE flow's single-use, 90-day refresh tokens
 *     are a different shape and are not what this connector uses — it is a
 *     confidential server-side client.)
 *   - Every API request carries `Square-Version` pinning the dated API version
 *     the components were written against.
 *
 * Field storage split:
 *   - Vault (secret):                `{ accessToken, refreshToken, accessTokenExpiresAt? }`
 *   - instance.metadata (non-secret): `{ merchantId, environment, locationId?, merchantName? }`
 *
 * `clientId` (Application ID) / `clientSecret` are platform-level env vars
 * (`SQUARE_CLIENT_ID`, `SQUARE_CLIENT_SECRET`) — the OAuth app is shared across
 * all KineticFlux organizations, so they are NOT per-instance credentials and
 * are absent here.
 *
 * Resolved envelope (runner-side — note the refresh token is NOT forwarded):
 * `{ authType: 'SQUARE_OAUTH2', creds: { merchantId, environment, accessToken, locationId? } }`.
 *
 * Docs: https://developer.squareup.com/docs/oauth-api/overview
 */
export class SquareOAuth2CredentialsDTO {
    merchantId;
    environment;
    locationId;
    accessToken;
    refreshToken;
}
__decorate([
    ApiProperty({
        description: 'Square merchant ID this connection is scoped to. Populated automatically from the OAuth token response (`merchant_id`).',
        example: 'MLxxxxxxxxxxx',
    }),
    IsString(),
    Length(4, 128),
    __metadata("design:type", String)
], SquareOAuth2CredentialsDTO.prototype, "merchantId", void 0);
__decorate([
    ApiProperty({
        description: 'Which Square environment this connection targets. `production` uses connect.squareup.com; `sandbox` uses connect.squareupsandbox.com. Set automatically from the deployment SQUARE_ENVIRONMENT setting at connect time.',
        enum: ['production', 'sandbox'],
        example: 'production',
    }),
    IsIn(['production', 'sandbox']),
    __metadata("design:type", String)
], SquareOAuth2CredentialsDTO.prototype, "environment", void 0);
__decorate([
    ApiPropertyOptional({
        description: "Primary Square location ID, discovered from GET /v2/locations after the handshake. Used as the default `location_id` where a component needs one; a component input always overrides it.",
        example: 'Lxxxxxxxxxxxxx',
    }),
    IsOptional(),
    IsString(),
    Length(1, 128),
    __metadata("design:type", String)
], SquareOAuth2CredentialsDTO.prototype, "locationId", void 0);
__decorate([
    ApiProperty({
        description: 'Square OAuth2 access token. Valid for 30 days; refreshed by svc before expiry.',
        example: '••••',
    }),
    IsString(),
    Length(20, 4096),
    __metadata("design:type", String)
], SquareOAuth2CredentialsDTO.prototype, "accessToken", void 0);
__decorate([
    ApiProperty({
        description: 'Square OAuth2 refresh token. Multi-use and non-expiring for the authorization-code flow. Never leaves svc.',
        example: '••••',
    }),
    IsString(),
    Length(20, 4096),
    __metadata("design:type", String)
], SquareOAuth2CredentialsDTO.prototype, "refreshToken", void 0);
