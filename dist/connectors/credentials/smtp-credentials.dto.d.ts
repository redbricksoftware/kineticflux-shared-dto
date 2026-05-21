/**
 * Credentials for an SMTP ConnectorInstance.
 *
 * Five-field shape: host, port, secure flag, username, password. The host +
 * port + secure trio describe the server endpoint and TLS mode; username +
 * password authenticate.
 *
 * Resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'SMTP', creds: { host, port, secure, username, password } }.
 * The smtp-send-email component passes these to nodemailer.createTransport.
 *
 * Field classification (metadata vs Vault — splitCredsByClassification):
 *   - host, port, secure, username → metadata (non-secret)
 *   - password → Vault (secret)
 *
 * `port` is stored as a numeric string in the form (CredentialSchemaDTO has
 * no integer type today) but persists as a number once parsed; `secure` is
 * a boolean-string ("true"/"false") in the form and a real boolean in the
 * resolved envelope.
 *
 * Spec: meta/todo_and_plans/2026-05-19-standalone-component-credential-migration-plan.md §Phase 4
 */
export declare class SmtpCredentialsDTO {
    host: string;
    port: number;
    secure: string;
    username: string;
    password: string;
}
