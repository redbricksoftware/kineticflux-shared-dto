var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
/**
 * Pinterest OAuth2 credential DTO — three-field Vault shape.
 *
 * accessToken and refreshToken are written to Vault via SecretRef by the svc
 * OAuth callback after the authorization-code exchange. username is discovered
 * from `GET https://api.pinterest.com/v5/user_account` immediately after the
 * token exchange and stored in ConnectorInstance.metadata (non-secret).
 *
 * QUIRK: Pinterest's `/v5/user_account` does NOT return a stable numeric user
 * id. `username` is the only identifier available and CAN CHANGE if the user
 * renames their Pinterest account. If the username changes after the connector
 * instance is created, the stored username becomes stale but the tokens remain
 * valid. Operators should treat username as a display hint only, not a stable
 * foreign-key. Document this when surfacing the identifier in the UI.
 *
 * Token lifetimes: access token ~30 days. refresh token ~1 year (rolling) when
 * `continuous_refresh=true` is sent on the initial token exchange — the refresh
 * token rolls forward on each use so it stays valid indefinitely while in use.
 *
 * v1 deferred-refresh policy: the runner re-resolves credentials from svc on
 * each run. Stale access tokens force re-connect through the OAuth modal. Token
 * refresh is a v2 concern.
 *
 * Resolved envelope:
 * `{ authType: 'PINTEREST_OAUTH2', creds: { username, accessToken, refreshToken } }`.
 */
export class PinterestOAuth2CredentialsDTO {
    username;
    accessToken;
    refreshToken;
}
__decorate([
    ApiProperty({
        description: 'Pinterest username. Discovered via GET /v5/user_account after token exchange. Treat as a display hint — not a stable foreign-key (can change if user renames account).',
        example: 'my_pinterest_account',
    }),
    IsString(),
    Length(1, 100),
    __metadata("design:type", String)
], PinterestOAuth2CredentialsDTO.prototype, "username", void 0);
__decorate([
    ApiProperty({
        description: 'Pinterest OAuth2 access token. Valid for ~30 days.',
        example: '••••',
    }),
    IsString(),
    Length(10, 4000),
    __metadata("design:type", String)
], PinterestOAuth2CredentialsDTO.prototype, "accessToken", void 0);
__decorate([
    ApiProperty({
        description: 'Pinterest OAuth2 refresh token. Rolls forward on each use when continuous_refresh=true; stays valid ~1 year while actively refreshed.',
        example: '••••',
    }),
    IsString(),
    Length(10, 4000),
    __metadata("design:type", String)
], PinterestOAuth2CredentialsDTO.prototype, "refreshToken", void 0);
