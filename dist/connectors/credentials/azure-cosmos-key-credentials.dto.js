var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsString, Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
/**
 * Credentials for an Azure Cosmos DB ConnectorInstance (authType=AZURE_COSMOS_KEY).
 *
 * `endpoint` is non-sensitive (the account URL) — stored on instance.metadata.
 * `key` is the account primary master key — stored in Vault.
 *
 * Resolved envelope:
 * `{ authType: 'AZURE_COSMOS_KEY', creds: { endpoint, key } }`.
 *
 * The `@azure/cosmos` SDK signs every outbound request locally using the
 * master key (HMAC-SHA256). No JIT token mint; no browser OAuth flow.
 *
 * Endpoint must start with `https://` and end with `.documents.azure.com`
 * (or `.documents.azure.com:443/`). This is enforced here AND in the runner's
 * `makeCosmosClient` factory as an SSRF guard.
 *
 * Key is a long base64 string (~88 chars). Basic charset validation here; the
 * runner's credential probe does the live cryptographic check.
 */
export class AzureCosmosKeyCredentialsDTO {
    endpoint;
    key;
}
__decorate([
    ApiProperty({
        description: 'Cosmos DB account endpoint URL. Format: https://<account>.documents.azure.com:443/ (trailing slash optional).',
        example: 'https://myaccount.documents.azure.com:443/',
    }),
    IsString(),
    Length(10, 256)
    // DTO-BUG-013: the old `.+` account segment also matched `/`, so a URL whose
    // REAL host is attacker-controlled — e.g. `https://evil.com/.documents.azure.com`
    // — passed this "SSRF guard". Constrain the account label to the Azure account
    // naming grammar (a single DNS label: alphanumeric + hyphen, 3-63 chars) and
    // anchor the whole authority, mirroring the runner's `makeCosmosClient` regex
    // so the DTO guard and the runtime guard cannot drift.
    ,
    Matches(/^https:\/\/[A-Za-z0-9][A-Za-z0-9-]{0,62}\.documents\.azure\.com(:\d+)?\/?$/, {
        message: 'endpoint must be a valid Azure Cosmos DB account URL (https://<account>.documents.azure.com:443/)',
    }),
    __metadata("design:type", String)
], AzureCosmosKeyCredentialsDTO.prototype, "endpoint", void 0);
__decorate([
    ApiProperty({
        description: 'Cosmos DB account primary master key (base64, ~88 chars). Find under Keys in the Azure portal.',
        example: 'C2y6yDjf5/R+ob0N8A7Cgv30VRDJIWEHLM+4QDU5DE2nQ9nDuVTqobD4b8mGGyPMbIZnqyMsEcaGQy67XIw/Jw==',
    }),
    IsString(),
    Length(32, 256),
    Matches(/^[A-Za-z0-9+/=]{32,256}$/, {
        message: 'key must be a valid base64 Cosmos DB master key',
    }),
    __metadata("design:type", String)
], AzureCosmosKeyCredentialsDTO.prototype, "key", void 0);
