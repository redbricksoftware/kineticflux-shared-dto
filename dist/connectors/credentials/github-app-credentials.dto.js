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
exports.GitHubAppCredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials for a GitHub App ConnectorInstance (authType=GITHUB_APP).
 *
 * The runner uses appId + privateKey to sign a JWT, then exchanges it for a
 * short-lived installation access token scoped to installationId. All three
 * fields are stored in Vault.
 *
 * appId and installationId are stored as strings (numeric IDs from GitHub's
 * API) to avoid lossy float64 handling for large IDs.
 *
 * Resolved envelope:
 * `{ authType: 'GITHUB_APP', creds: { appId, privateKey, installationId } }`.
 */
class GitHubAppCredentialsDTO {
    appId;
    privateKey;
    installationId;
}
exports.GitHubAppCredentialsDTO = GitHubAppCredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'GitHub App numeric ID (shown in the App settings page). Stored as a string.',
        example: '123456',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^\d+$/, { message: 'appId must be a numeric string' }),
    (0, class_validator_1.Length)(1, 20),
    __metadata("design:type", String)
], GitHubAppCredentialsDTO.prototype, "appId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'PEM-encoded RSA private key generated on the GitHub App settings page.',
        example: '-----BEGIN RSA PRIVATE KEY-----\nMIIEowIBAAK...\n-----END RSA PRIVATE KEY-----',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(100, 16384),
    __metadata("design:type", String)
], GitHubAppCredentialsDTO.prototype, "privateKey", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'GitHub App installation ID for the target org/user. Stored as a string.',
        example: '78901234',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^\d+$/, { message: 'installationId must be a numeric string' }),
    (0, class_validator_1.Length)(1, 20),
    __metadata("design:type", String)
], GitHubAppCredentialsDTO.prototype, "installationId", void 0);
