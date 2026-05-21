/**
 * Credentials for a Twilio ConnectorInstance.
 *
 * Twilio uses HTTP Basic with the Account SID as username and the Auth Token
 * as password. The SID is a public identifier (starts with `AC` followed by
 * 32 hex chars); the token is the 32-hex-char secret that authenticates as
 * the account.
 *
 * Resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'TWILIO', creds: { accountSid, authToken } }. The runner's
 * sms-send Twilio client consumes that envelope and Base64-encodes the
 * pair for the Authorization header at call time.
 *
 * Why a vendor-specific DTO instead of the generic ApiKeyCredentialsDTO:
 * Twilio has a two-field credential — a public account identifier plus a
 * secret — that doesn't fit the single-field `apiKey` shape. The accountSid
 * lives in ConnectorInstance.metadata (it's not secret) and the authToken
 * lives in Vault; the resolver merges both into the envelope above.
 *
 * Spec: meta/docs/superpowers/specs/2026-05-19-standalone-component-credential-ux-design.md
 */
export declare class TwilioCredentialsDTO {
    accountSid: string;
    authToken: string;
}
