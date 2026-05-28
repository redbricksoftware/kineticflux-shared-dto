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
exports.XeroOAuth2CredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
/**
 * Xero OAuth2 credential — three-field Vault shape (tenantId + accessToken +
 * refreshToken). tenantId is the Xero organisation identifier discovered via
 * `GET https://api.xero.com/connections` immediately after the token exchange.
 * It must be sent on every API call as the `Xero-tenant-id` header (the API
 * base is `https://api.xero.com/api.xro/2.0/`). Access tokens are short-lived
 * (~30 min); refresh tokens are long-lived (~60d) and rotate on each refresh.
 *
 * Resolved envelope:
 * `{ authType: 'XERO_OAUTH2', creds: { tenantId, accessToken, refreshToken } }`.
 */
class XeroOAuth2CredentialsDTO {
    tenantId;
    accessToken;
    refreshToken;
}
exports.XeroOAuth2CredentialsDTO = XeroOAuth2CredentialsDTO;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^[0-9a-f-]{36}$/i, { message: 'tenantId must be a Xero organisation UUID' }),
    __metadata("design:type", String)
], XeroOAuth2CredentialsDTO.prototype, "tenantId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(20, 4096),
    __metadata("design:type", String)
], XeroOAuth2CredentialsDTO.prototype, "accessToken", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(20, 4096),
    __metadata("design:type", String)
], XeroOAuth2CredentialsDTO.prototype, "refreshToken", void 0);
