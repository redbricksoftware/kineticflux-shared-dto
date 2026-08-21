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
 * monday.com OAuth2 authorization-code credential (authType=MONDAY_OAUTH2).
 *
 * Produced by the OAuth handshake in svc — never accepted directly from the
 * client. The DTO exists so the persistence + resolve paths can validate the
 * bytes the handshake stored.
 *
 * Key facts:
 *   - Authorize URL: `https://auth.monday.com/oauth2/authorize`
 *   - Token URL:     `https://auth.monday.com/oauth2/token`
 *     Both are FIXED hosts (monday has no per-tenant auth subdomain), so
 *     there is no interpolated hostname and no SSRF surface.
 *   - Client credentials go in the POST body, not HTTP Basic.
 *   - Access tokens are **PERMANENT** and there is **NO refresh token**:
 *     "Tokens do not expire and are valid until the user uninstalls your app.
 *     Our OAuth flow does not support refresh tokens."
 *     (https://developer.monday.com/apps/docs/oauth)
 *     The envelope therefore carries only `accessToken` — same shape as
 *     NotionOAuth2CredentialsDTO, and there is nothing for svc to rotate.
 *
 * WHY A SECOND MONDAY AUTHTYPE EXISTS (the `API_KEY` arm is not going away):
 * monday only signs webhook deliveries — the HS256 JWT the `MONDAY_JWT`
 * signature strategy verifies — when the webhook was created by an app/OAuth
 * token. Subscriptions created with a personal API token arrive unsigned and
 * are rejected fail-closed by the ingress, which is why `monday_webhook_trigger`
 * requires a connection made through THIS authType.
 *
 * HEADER FORM: an OAuth access token is sent as `Authorization: Bearer <token>`
 * (monday's token response sets `token_type: "Bearer"`), whereas the personal
 * API token of the `API_KEY` arm is sent RAW with no prefix. The two arms are
 * deliberately NOT shape-compatible — see `runner/src/connectors/monday/_shared.ts`
 * `mondayAuthHeader()`.
 *
 * `clientId` / `clientSecret` are platform-level deployment config
 * (`MONDAY_OAUTH_CLIENT_ID` / `MONDAY_OAUTH_CLIENT_SECRET`, or a
 * `connector_oauth_apps` registration) — the monday App is shared across all
 * KineticFlux organizations, so they are NOT per-instance credentials and are
 * absent here. The client secret never enters this envelope and never reaches
 * the runner.
 *
 * Docs: https://developer.monday.com/apps/docs/oauth
 */
export class MondayOAuth2CredentialsDTO {
    accessToken;
}
__decorate([
    ApiProperty({
        description: 'OAuth2 access token from monday.com. Permanent until the user uninstalls the app — monday issues no refresh token.',
        example: '••••',
    }),
    IsString(),
    Length(20, 4096),
    __metadata("design:type", String)
], MondayOAuth2CredentialsDTO.prototype, "accessToken", void 0);
