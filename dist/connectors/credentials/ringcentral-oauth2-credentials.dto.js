var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsEnum, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
/**
 * RingCentral OAuth2 credential — DTO for the fields stored in the credential modal.
 *
 * Split:
 *   - instance.metadata: environment ('sandbox'|'production'), accountId, extensionId
 *   - Vault (SecretRef): accessToken, refreshToken
 *
 * The `environment` toggle controls the API base URL:
 *   sandbox:    https://platform.devtest.ringcentral.com
 *   production: https://platform.ringcentral.com
 *
 * accountId and extensionId are discovered via
 *   GET /restapi/v1.0/account/~/extension/~
 * immediately after the OAuth token exchange.
 *
 * Access tokens are short-lived (~1 hour); refresh tokens are ~7 days and rotate.
 * v1 deferred-refresh policy: stale tokens force re-connect via the OAuth modal.
 *
 * Resolved envelope:
 * `{ authType: 'RINGCENTRAL_OAUTH2', creds: { environment, accountId, extensionId, accessToken, refreshToken } }`.
 */
// Values are lowercase by vendor contract — they select the API base URL
// (see class doc above); the runner's ringcentralBaseUrl() switches on the
// exact literal, so do NOT uppercase these.
export var RingcentralEnvironmentENUM;
(function (RingcentralEnvironmentENUM) {
    RingcentralEnvironmentENUM["SANDBOX"] = "sandbox";
    RingcentralEnvironmentENUM["PRODUCTION"] = "production";
})(RingcentralEnvironmentENUM || (RingcentralEnvironmentENUM = {}));
export class RingcentralOAuth2CredentialsDTO {
    environment;
    accessToken;
    refreshToken;
    accountId;
    extensionId;
}
__decorate([
    ApiProperty({
        description: 'RingCentral environment. Controls the API base URL: sandbox=https://platform.devtest.ringcentral.com, production=https://platform.ringcentral.com.',
        enum: RingcentralEnvironmentENUM,
        example: RingcentralEnvironmentENUM.PRODUCTION,
    }),
    IsEnum(RingcentralEnvironmentENUM),
    __metadata("design:type", String)
], RingcentralOAuth2CredentialsDTO.prototype, "environment", void 0);
__decorate([
    ApiProperty({
        description: 'RingCentral OAuth2 access token. Short-lived (~1 hour). Sent as Bearer token on every API call.',
        example: '••••',
    }),
    IsString(),
    Length(10, 4000),
    __metadata("design:type", String)
], RingcentralOAuth2CredentialsDTO.prototype, "accessToken", void 0);
__decorate([
    ApiProperty({
        description: 'RingCentral OAuth2 refresh token. Valid ~7 days; rotates on each refresh.',
        example: '••••',
    }),
    IsString(),
    Length(10, 4000),
    __metadata("design:type", String)
], RingcentralOAuth2CredentialsDTO.prototype, "refreshToken", void 0);
__decorate([
    ApiProperty({
        description: 'RingCentral account ID. Discovered via GET /restapi/v1.0/account/~/extension/~ after the OAuth token exchange.',
        example: '400123456',
    }),
    IsString(),
    Length(1, 64),
    __metadata("design:type", String)
], RingcentralOAuth2CredentialsDTO.prototype, "accountId", void 0);
__decorate([
    ApiProperty({
        description: 'RingCentral extension ID. Discovered via GET /restapi/v1.0/account/~/extension/~ after the OAuth token exchange.',
        example: '400123789',
    }),
    IsString(),
    Length(1, 64),
    __metadata("design:type", String)
], RingcentralOAuth2CredentialsDTO.prototype, "extensionId", void 0);
