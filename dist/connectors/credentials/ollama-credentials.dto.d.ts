/**
 * Credentials for an Ollama ConnectorInstance.
 *
 * Ollama is a self-hosted LLM server — authentication is by network
 * reachability, not by API key. The sole "credential" is the URL of the
 * server itself, stored cleartext in ConnectorInstance.metadata (NOT in
 * Vault) per the cleartext-vs-secret classification rules in
 * `credential-classification.util.ts`.
 *
 * Resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'OLLAMA_CONNECTION', creds: { baseUrl } }. The runner's
 * Ollama-backed components (`llm`, `embedding`) consume that envelope and
 * instantiate their per-component client from the resolved baseUrl.
 *
 * Why a vendor-specific DTO instead of the generic ApiKeyCredentialsDTO:
 * the shape is genuinely different (baseUrl, not apiKey), and the @IsPublicUrl
 * decorator gives meaningful at-rest validation. OpenAI and Anthropic
 * remain on ApiKeyCredentialsDTO (no per-vendor class) because their
 * envelopes ARE structurally identical to the generic shape — splitting
 * by name without splitting by structure would be cargo-culting.
 *
 * Spec: meta/docs/superpowers/specs/2026-05-19-standalone-component-credential-ux-design.md
 */
export declare class OllamaCredentialsDTO {
    baseUrl: string;
}
