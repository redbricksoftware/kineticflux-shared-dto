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
exports.DiscordWebhookCredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials for a Discord ConnectorInstance.
 *
 * Discord channel webhooks authenticate by URL secrecy alone — the channel
 * token is embedded in the path component
 * (`https://discord.com/api/webhooks/{channelId}/{token}`). Anyone with the
 * URL can post to the channel, so the entire URL is stored as a single
 * secret (Vault) instead of being split into id+token fields.
 *
 * Resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'DISCORD_WEBHOOK', creds: { webhookUrl } }. The runner's
 * discord-message component POSTs to the URL directly — no header
 * authentication needed.
 *
 * Why a vendor-specific DTO instead of the generic ApiKeyCredentialsDTO:
 * the field is genuinely a URL (validated with IsUrl) and using `webhookUrl`
 * as the key name keeps the consuming-component code readable.
 *
 * Spec: meta/docs/superpowers/specs/2026-05-19-standalone-component-credential-ux-design.md
 */
class DiscordWebhookCredentialsDTO {
    webhookUrl;
}
exports.DiscordWebhookCredentialsDTO = DiscordWebhookCredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Discord channel webhook URL. Must match the discord.com/api/webhooks/{channelId}/{token} shape. Stored as a secret because the URL contains the channel-scoped token.',
        example: 'https://discord.com/api/webhooks/123456789012345678/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsUrl)({ require_tld: true, require_protocol: true, protocols: ['https'] }),
    (0, class_validator_1.Length)(1, 2048),
    (0, class_validator_1.Matches)(/^https:\/\/(discord\.com|discordapp\.com)\/api\/webhooks\/[0-9]+\/[A-Za-z0-9_-]+/, {
        message: 'webhookUrl must point at the Discord webhooks endpoint',
    }),
    __metadata("design:type", String)
], DiscordWebhookCredentialsDTO.prototype, "webhookUrl", void 0);
