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
exports.GitHubPatCredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials for a GitHub personal access token ConnectorInstance
 * (authType=GITHUB_PAT).
 *
 * Supports both classic tokens (ghp_*) and fine-grained tokens (github_pat_*).
 * The runner passes this as a Bearer token in the Authorization header against
 * api.github.com.
 *
 * Resolved envelope:
 * `{ authType: 'GITHUB_PAT', creds: { token } }`.
 */
class GitHubPatCredentialsDTO {
    token;
}
exports.GitHubPatCredentialsDTO = GitHubPatCredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'GitHub personal access token (classic ghp_* or fine-grained github_pat_*).',
        example: 'ghp_abcdefghijklmnopqrstuvwxyz0123456789AB',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(10, 256),
    __metadata("design:type", String)
], GitHubPatCredentialsDTO.prototype, "token", void 0);
