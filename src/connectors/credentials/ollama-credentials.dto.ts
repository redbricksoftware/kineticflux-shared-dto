import { IsString, Length } from 'class-validator';
import { IsPublicUrl } from '../../validators/isPublicUrl.validator.js';
import { ApiProperty } from '@nestjs/swagger';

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
export class OllamaCredentialsDTO {
  @ApiProperty({
    description: 'URL of the Ollama server. http:// is permitted for self-hosted deployments; prefer https:// in production.',
    example: 'http://ollama.internal.example.com:11434',
  })
  @IsString()
  // http is intentionally allowed: Ollama is self-hosted and often runs without TLS on private
  // networks. Literal private IPs are still rejected by @IsPublicUrl. The runtime assertPublicUrlAsync
  // adds DNS-based SSRF protection at fetch time.
  @IsPublicUrl({ protocols: ['http', 'https'] })
  @Length(1, 2048)
  baseUrl!: string;
}
