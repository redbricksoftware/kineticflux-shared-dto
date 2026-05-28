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
exports.RingcentralOAuth2CredentialsDTO = exports.RingcentralEnvironmentENUM = void 0;
const class_validator_1 = require("class-validator");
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
var RingcentralEnvironmentENUM;
(function (RingcentralEnvironmentENUM) {
    RingcentralEnvironmentENUM["SANDBOX"] = "sandbox";
    RingcentralEnvironmentENUM["PRODUCTION"] = "production";
})(RingcentralEnvironmentENUM || (exports.RingcentralEnvironmentENUM = RingcentralEnvironmentENUM = {}));
class RingcentralOAuth2CredentialsDTO {
    environment;
    accessToken;
    refreshToken;
    accountId;
    extensionId;
}
exports.RingcentralOAuth2CredentialsDTO = RingcentralOAuth2CredentialsDTO;
__decorate([
    (0, class_validator_1.IsEnum)(RingcentralEnvironmentENUM),
    __metadata("design:type", String)
], RingcentralOAuth2CredentialsDTO.prototype, "environment", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(10, 4000),
    __metadata("design:type", String)
], RingcentralOAuth2CredentialsDTO.prototype, "accessToken", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(10, 4000),
    __metadata("design:type", String)
], RingcentralOAuth2CredentialsDTO.prototype, "refreshToken", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RingcentralOAuth2CredentialsDTO.prototype, "accountId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RingcentralOAuth2CredentialsDTO.prototype, "extensionId", void 0);
