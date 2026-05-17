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
exports.SlackBotTokenCredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials for a Slack ConnectorInstance (authType=BOT_TOKEN).
 * Stored encrypted in ConnectorInstance.credsJson by the existing svc
 * machinery; resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'BOT_TOKEN', creds: { botToken } }.
 *
 * Spec: docs/superpowers/specs/2026-05-16-connectors-settings-redesign.md §5 Phase 2
 */
class SlackBotTokenCredentialsDTO {
    botToken;
}
exports.SlackBotTokenCredentialsDTO = SlackBotTokenCredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Slack bot token (xoxb-…). Find at https://api.slack.com/apps under OAuth & Permissions.',
        example: 'xoxb-1234567890-1234567890-AbCdEfGhIjKlMnOpQrStUvWx',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^xoxb-[A-Za-z0-9-]+$/, { message: 'botToken must look like "xoxb-…"' }),
    (0, class_validator_1.Length)(20, 2048),
    __metadata("design:type", String)
], SlackBotTokenCredentialsDTO.prototype, "botToken", void 0);
