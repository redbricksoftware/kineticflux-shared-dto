var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsString, IsUrl, Length } from 'class-validator';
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
 * the shape is genuinely different (baseUrl, not apiKey), and the IsUrl
 * decorator gives meaningful at-rest validation. OpenAI and Anthropic
 * remain on ApiKeyCredentialsDTO (no per-vendor class) because their
 * envelopes ARE structurally identical to the generic shape — splitting
 * by name without splitting by structure would be cargo-culting.
 *
 * Spec: meta/docs/superpowers/specs/2026-05-19-standalone-component-credential-ux-design.md
 */
export class OllamaCredentialsDTO {
    baseUrl;
}
__decorate([
    ApiProperty({
        description: 'URL of the Ollama server. http:// is permitted for local development; in production reverse-proxy to https://.',
        example: 'http://localhost:11434',
    }),
    IsString(),
    IsUrl({ require_tld: false, require_protocol: true, protocols: ['http', 'https'] }),
    Length(1, 2048),
    __metadata("design:type", String)
], OllamaCredentialsDTO.prototype, "baseUrl", void 0);
