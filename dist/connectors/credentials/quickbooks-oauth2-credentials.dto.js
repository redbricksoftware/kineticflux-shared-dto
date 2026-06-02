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
 * QuickBooks Online OAuth2 credential — three-field Vault shape (realmId +
 * accessToken + refreshToken). realmId is the Intuit company identifier returned
 * as a query param on the OAuth callback; it scopes every API call (the API
 * base is `https://quickbooks.api.intuit.com/v3/company/{realmId}/`). Access
 * tokens are short-lived (~1h); refresh tokens are long-lived (~100d) and
 * rotate on each refresh.
 *
 * Resolved envelope:
 * `{ authType: 'QUICKBOOKS_OAUTH2', creds: { realmId, accessToken, refreshToken } }`.
 */
export class QuickbooksOAuth2CredentialsDTO {
    realmId;
    accessToken;
    refreshToken;
}
__decorate([
    ApiProperty({
        description: 'Intuit company (realm) identifier. Returned as a query param on the OAuth callback; scopes every QuickBooks Online API call (base: https://quickbooks.api.intuit.com/v3/company/{realmId}/).',
        example: '4620816365',
    }),
    IsString(),
    Matches(/^[0-9]{6,20}$/, { message: 'realmId must be a numeric Intuit company id' }),
    __metadata("design:type", String)
], QuickbooksOAuth2CredentialsDTO.prototype, "realmId", void 0);
__decorate([
    ApiProperty({
        description: 'QuickBooks OAuth2 access token. Short-lived (~1 hour).',
        example: '••••',
    }),
    IsString(),
    Length(20, 4096),
    __metadata("design:type", String)
], QuickbooksOAuth2CredentialsDTO.prototype, "accessToken", void 0);
__decorate([
    ApiProperty({
        description: 'QuickBooks OAuth2 refresh token. Long-lived (~100 days); rotates on each refresh.',
        example: '••••',
    }),
    IsString(),
    Length(20, 4096),
    __metadata("design:type", String)
], QuickbooksOAuth2CredentialsDTO.prototype, "refreshToken", void 0);
