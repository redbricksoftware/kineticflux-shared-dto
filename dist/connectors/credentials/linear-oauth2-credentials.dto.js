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
exports.LinearOAuth2CredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
/**
 * Credentials for a Linear ConnectorInstance (authType=LINEAR_OAUTH2).
 *
 * Produced by the OAuth2 handshake in svc — never accepted directly from the
 * client. Access tokens expire (~10 min default); refresh tokens are long-lived.
 * Both are stored in Vault.
 */
class LinearOAuth2CredentialsDTO {
    accessToken;
    refreshToken;
}
exports.LinearOAuth2CredentialsDTO = LinearOAuth2CredentialsDTO;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(10, 4096),
    __metadata("design:type", String)
], LinearOAuth2CredentialsDTO.prototype, "accessToken", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(10, 4096),
    __metadata("design:type", String)
], LinearOAuth2CredentialsDTO.prototype, "refreshToken", void 0);
