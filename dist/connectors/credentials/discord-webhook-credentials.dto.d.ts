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
 * the field is genuinely a URL (validated with @IsPublicUrl) and using `webhookUrl`
 * as the key name keeps the consuming-component code readable.
 *
 * Spec: meta/docs/superpowers/specs/2026-05-19-standalone-component-credential-ux-design.md
 */
export declare class DiscordWebhookCredentialsDTO {
    webhookUrl: string;
}
