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
exports.SlackOAuth2CredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials for a Slack ConnectorInstance (authType=OAUTH2).
 *
 * Produced by the OAuth handshake in svc — never accepted directly from the
 * client. The DTO exists so the persistence + reveal paths (which mirror the
 * BOT_TOKEN shape) can validate the bytes the handshake stored.
 *
 * Spec: docs/superpowers/specs/2026-05-17-slack-oauth-design.md §3 (shared-dto)
 */
class SlackOAuth2CredentialsDTO {
    accessToken;
    workspaceId;
    workspaceName;
    botUserId;
    scopes;
}
exports.SlackOAuth2CredentialsDTO = SlackOAuth2CredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Bot access token returned by oauth.v2.access (xoxb-...). Stored encrypted via SecretRef.',
        example: 'xoxb-1234567890-1234567890-AbCdEfGhIjKlMnOpQrStUvWx',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^xoxb-[A-Za-z0-9-]+$/, { message: 'accessToken must look like "xoxb-…"' }),
    (0, class_validator_1.Length)(20, 2048),
    __metadata("design:type", String)
], SlackOAuth2CredentialsDTO.prototype, "accessToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Slack workspace (team) id the access token authorizes.',
        example: 'T12345ABCDE',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(3),
    __metadata("design:type", String)
], SlackOAuth2CredentialsDTO.prototype, "workspaceId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Workspace display name captured at OAuth time. Surfaced as the instance label.',
        example: 'Acme Inc',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    __metadata("design:type", String)
], SlackOAuth2CredentialsDTO.prototype, "workspaceName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Bot user id within the workspace, as returned by oauth.v2.access. Used to scope future bot-message lookups.',
        example: 'U12345BOT',
        nullable: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SlackOAuth2CredentialsDTO.prototype, "botUserId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Granted bot scopes (comma-separated, exactly as Slack returned).',
        example: 'chat:write,channels:read',
        nullable: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SlackOAuth2CredentialsDTO.prototype, "scopes", void 0);
