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
 * Credentials for a Linear ConnectorInstance (authType=LINEAR_OAUTH2).
 *
 * Produced by the OAuth2 handshake in svc — never accepted directly from the
 * client. Access tokens expire (~10 min default); refresh tokens are long-lived.
 * Both are stored in Vault.
 */
export class LinearOAuth2CredentialsDTO {
    accessToken;
    refreshToken;
}
__decorate([
    ApiProperty({
        description: 'Linear OAuth2 access token. Short-lived (~10 min default). Sent as Bearer token on every API call.',
        example: '••••',
    }),
    IsString(),
    Length(10, 4096),
    __metadata("design:type", String)
], LinearOAuth2CredentialsDTO.prototype, "accessToken", void 0);
__decorate([
    ApiProperty({
        description: 'Linear OAuth2 refresh token. Long-lived; used to obtain a new access token when the current one expires.',
        example: '••••',
    }),
    IsString(),
    Length(10, 4096),
    __metadata("design:type", String)
], LinearOAuth2CredentialsDTO.prototype, "refreshToken", void 0);
