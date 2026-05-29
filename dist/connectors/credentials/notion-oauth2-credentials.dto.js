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
 * Credentials for a Notion ConnectorInstance (authType=NOTION_OAUTH2).
 *
 * Produced by the OAuth handshake in svc — never accepted directly from the
 * client. The DTO exists so the persistence + resolve paths can validate the
 * bytes the handshake stored.
 *
 * NOTE: Notion OAuth2 access tokens are PERMANENT until revoked — there is
 * NO refresh token. The envelope therefore carries only `accessToken`.
 */
export class NotionOAuth2CredentialsDTO {
    accessToken;
}
__decorate([
    ApiProperty({
        description: 'OAuth2 access token from Notion. Permanent until revoked by the user or integration.',
        example: 'ntn_abc123...',
    }),
    IsString(),
    Length(20, 4096),
    __metadata("design:type", String)
], NotionOAuth2CredentialsDTO.prototype, "accessToken", void 0);
