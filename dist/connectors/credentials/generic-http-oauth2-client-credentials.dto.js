var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsOptional, IsString, Length } from 'class-validator';
import { IsPublicUrl } from '../../validators/isPublicUrl.validator.js';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
/**
 * Credentials for a generic_http ConnectorInstance with authType=OAUTH2_CLIENT_CREDENTIALS.
 * Two-legged machine-to-machine OAuth2 client_credentials grant.
 *
 * svc persists clientId + clientSecret to Vault; tokenUrl + scopes go to
 * ConnectorInstance.metadata for display (tokenUrl is not sensitive but the
 * shape mirrors ADP's metadata placement for tokenUrl).
 *
 * Resolved at runtime into { vendor: 'generic_http', authType: 'OAUTH2_CLIENT_CREDENTIALS',
 * creds: { clientId, clientSecret, tokenUrl, scopes? } }.
 *
 * Spec: docs/superpowers/specs/2026-05-17-connectors-phase-4-http-request-design.md §2.4
 */
export class GenericHttpOAuth2ClientCredentialsCredentialsDTO {
    clientId;
    clientSecret;
    tokenUrl;
    scopes;
}
__decorate([
    ApiProperty({
        description: 'OAuth2 client ID.',
        example: 'my-app-client-id',
    }),
    IsString(),
    Length(1, 512),
    __metadata("design:type", String)
], GenericHttpOAuth2ClientCredentialsCredentialsDTO.prototype, "clientId", void 0);
__decorate([
    ApiProperty({
        description: 'OAuth2 client secret.',
        example: 'my-app-client-secret',
    }),
    IsString(),
    Length(1, 1024),
    __metadata("design:type", String)
], GenericHttpOAuth2ClientCredentialsCredentialsDTO.prototype, "clientSecret", void 0);
__decorate([
    ApiProperty({
        description: 'OAuth2 token endpoint URL. https-only.',
        example: 'https://auth.example.com/oauth/token',
    }),
    IsString(),
    IsPublicUrl({ protocols: ['https'] }),
    __metadata("design:type", String)
], GenericHttpOAuth2ClientCredentialsCredentialsDTO.prototype, "tokenUrl", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Optional space-separated OAuth2 scopes.',
        example: 'read:users write:posts',
    }),
    IsOptional(),
    IsString(),
    Length(1, 4096),
    __metadata("design:type", String)
], GenericHttpOAuth2ClientCredentialsCredentialsDTO.prototype, "scopes", void 0);
