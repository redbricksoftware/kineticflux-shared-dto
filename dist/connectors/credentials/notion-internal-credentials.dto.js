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
 * Credentials for a Notion ConnectorInstance (authType=NOTION_INTERNAL).
 *
 * The internal integration token is stored entirely in Vault — there is no
 * metadata split needed because the only non-secret context is the token
 * prefix, which is implicit in the token string itself. Resolved at runtime
 * by ctx.connectorInstanceResolver into
 * { authType: 'NOTION_INTERNAL', creds: { token } }.
 *
 * Token format: `secret_` prefix (classic integrations) or `ntn_` prefix
 * (new integrations introduced 2023). Both are accepted.
 */
export class NotionInternalCredentialsDTO {
    token;
}
__decorate([
    ApiProperty({
        description: 'Notion internal integration token (secret_* or ntn_*). Obtain from notion.so/my-integrations.',
        example: 'secret_abc123...',
    }),
    IsString(),
    Matches(/^(secret_|ntn_)/, { message: 'Token must start with secret_ or ntn_' }),
    Length(20, 4096),
    __metadata("design:type", String)
], NotionInternalCredentialsDTO.prototype, "token", void 0);
