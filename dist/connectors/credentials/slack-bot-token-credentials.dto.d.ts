/**
 * Credentials for a Slack ConnectorInstance (authType=BOT_TOKEN).
 * Stored encrypted in ConnectorInstance.credsJson by the existing svc
 * machinery; resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'BOT_TOKEN', creds: { botToken } }.
 *
 * Spec: docs/superpowers/specs/2026-05-16-connectors-settings-redesign.md §5 Phase 2
 */
export declare class SlackBotTokenCredentialsDTO {
    botToken: string;
}
