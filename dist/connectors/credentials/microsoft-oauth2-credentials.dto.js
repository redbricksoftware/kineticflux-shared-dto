"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MicrosoftOAuth2CredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials for a Microsoft OAuth2 ConnectorInstance
 * (authType=MICROSOFT_OAUTH2).
 *
 * Covers Microsoft 365, Azure AD, Teams, Outlook, SharePoint, and OneDrive
 * connectors. tenantId scopes the token endpoint; clientId + clientSecret
 * identify the registered Azure AD application; accessToken + refreshToken are
 * the user-delegated or app tokens. grantedScopes is stored as a
 * space-separated string (matching Microsoft's token response format) for
 * runtime scope-check decisions.
 *
 * Resolved envelope:
 * `{ authType: 'MICROSOFT_OAUTH2', creds: { tenantId, clientId, clientSecret,
 *   accessToken, refreshToken, grantedScopes? } }`.
 */
class MicrosoftOAuth2CredentialsDTO {
    tenantId;
    clientId;
    clientSecret;
    accessToken;
    refreshToken;
    grantedScopes;
    /**
     * Per-org Dataverse environment URL for Dynamics 365 (vendor='dynamics365').
     * Not used by m365 or power-bi — those resolve against fixed audiences
     * (graph.microsoft.com and analysis.windows.net/powerbi/api respectively).
     * Dynamics tokens are per-environment so the URL controls both the OAuth
     * scope at refresh time and the Web API base URL at request time.
     */
    dataverseUrl;
}
exports.MicrosoftOAuth2CredentialsDTO = MicrosoftOAuth2CredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Azure Active Directory tenant ID (UUID).',
        example: 'aaaabbbb-cccc-dddd-eeee-ffffgggghhh',
    }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], MicrosoftOAuth2CredentialsDTO.prototype, "tenantId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Azure AD application (client) ID (UUID).',
        example: '11112222-3333-4444-5555-666677778888',
    }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], MicrosoftOAuth2CredentialsDTO.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Azure AD application client secret.',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 1024),
    __metadata("design:type", String)
], MicrosoftOAuth2CredentialsDTO.prototype, "clientSecret", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Current OAuth2 access token.',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 8192),
    __metadata("design:type", String)
], MicrosoftOAuth2CredentialsDTO.prototype, "accessToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'OAuth2 refresh token used to obtain a new access token when expired.',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 8192),
    __metadata("design:type", String)
], MicrosoftOAuth2CredentialsDTO.prototype, "refreshToken", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Space-separated list of OAuth2 scopes that were granted (as returned by Microsoft token endpoint).',
        example: 'Mail.Read Calendars.Read offline_access',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MicrosoftOAuth2CredentialsDTO.prototype, "grantedScopes", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Per-org Dataverse environment URL for Dynamics 365 (https://yourorg.crm.dynamics.com).',
        example: 'https://yourorg.crm.dynamics.com',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUrl)({ require_protocol: true, protocols: ['https'] }),
    __metadata("design:type", String)
], MicrosoftOAuth2CredentialsDTO.prototype, "dataverseUrl", void 0);
