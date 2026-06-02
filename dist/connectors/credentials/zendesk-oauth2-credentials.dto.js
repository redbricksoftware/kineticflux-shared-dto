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
 * Credentials for a Zendesk ConnectorInstance (authType=ZENDESK_OAUTH2).
 *
 * Produced by the OAuth handshake in svc — never accepted directly from the
 * client. The DTO exists so the persistence + resolve paths can validate the
 * bytes the handshake stored.
 *
 * Spec: docs/superpowers/specs/2026-05-23-zendesk-oauth2-design.md
 */
export class ZendeskOAuth2CredentialsDTO {
    subdomain;
    accessToken;
    refreshToken;
}
__decorate([
    ApiProperty({
        description: 'Zendesk subdomain — the "acme" in acme.zendesk.com. Lowercase letters, digits, and hyphens; must start and end alphanumeric; max 63 chars.',
        example: 'acmedev',
    }),
    IsString(),
    Matches(/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/, {
        message: 'subdomain must match ^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$ — no dots, ASCII only',
    }),
    Length(1, 63),
    __metadata("design:type", String)
], ZendeskOAuth2CredentialsDTO.prototype, "subdomain", void 0);
__decorate([
    ApiProperty({
        description: 'OAuth2 access token returned by Zendesk POST /oauth/tokens (grant_type=authorization_code). Stored encrypted via SecretRef.',
        example: 'a1b2c3d4e5f6...',
    }),
    IsString(),
    Length(20, 4096),
    __metadata("design:type", String)
], ZendeskOAuth2CredentialsDTO.prototype, "accessToken", void 0);
__decorate([
    ApiProperty({
        description: 'OAuth2 refresh token returned by Zendesk POST /oauth/tokens. Used to obtain a fresh accessToken against the Zendesk OAuth2 token endpoint. Stored encrypted via SecretRef.',
        example: 'r1s2t3u4v5w6...',
    }),
    IsString(),
    Length(20, 4096),
    __metadata("design:type", String)
], ZendeskOAuth2CredentialsDTO.prototype, "refreshToken", void 0);
