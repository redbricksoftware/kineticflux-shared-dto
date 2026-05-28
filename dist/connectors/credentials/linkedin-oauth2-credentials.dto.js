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
exports.LinkedinOAuth2CredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
/**
 * LinkedIn OAuth2 credential — three-field Vault shape (personId + accessToken +
 * optional refreshToken). personId is the LinkedIn member identifier discovered
 * via `GET https://api.linkedin.com/v2/userinfo` immediately after the token
 * exchange. The `sub` field from the OIDC userinfo response IS the member URN
 * (e.g. `urn:li:person:abc123`); the `urn:li:person:` prefix is stripped to
 * store the bare personId. The full URN is reconstructed at runtime as
 * `urn:li:person:${personId}` for API calls that require it.
 *
 * Access token lifetime: ~60 days for standard sign-in OAuth2. Standard
 * sign-in OAuth2 does NOT issue refresh tokens; Marketing Developer Platform
 * (MDP) partners may receive them. refreshToken is therefore optional.
 *
 * Resolved envelope:
 * `{ authType: 'LINKEDIN_OAUTH2', creds: { personId, accessToken, refreshToken? } }`.
 */
class LinkedinOAuth2CredentialsDTO {
    personId;
    accessToken;
    // Refresh token is optional — LinkedIn standard sign-in OAuth2 does NOT issue
    // refresh tokens. Marketing Developer Platform partners receive them.
    refreshToken;
}
exports.LinkedinOAuth2CredentialsDTO = LinkedinOAuth2CredentialsDTO;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^[A-Za-z0-9_-]{4,50}$/, { message: 'personId must be a LinkedIn member id' }),
    __metadata("design:type", String)
], LinkedinOAuth2CredentialsDTO.prototype, "personId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(20, 4096),
    __metadata("design:type", String)
], LinkedinOAuth2CredentialsDTO.prototype, "accessToken", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(20, 4096),
    __metadata("design:type", String)
], LinkedinOAuth2CredentialsDTO.prototype, "refreshToken", void 0);
