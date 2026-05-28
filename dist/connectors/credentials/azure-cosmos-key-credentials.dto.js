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
exports.AzureCosmosKeyCredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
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
class AzureCosmosKeyCredentialsDTO {
    endpoint;
    key;
}
exports.AzureCosmosKeyCredentialsDTO = AzureCosmosKeyCredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Cosmos DB account endpoint URL. Format: https://<account>.documents.azure.com:443/ (trailing slash optional).',
        example: 'https://myaccount.documents.azure.com:443/',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(10, 256),
    (0, class_validator_1.Matches)(/^https:\/\/.+\.documents\.azure\.com(:\d+)?\/?$/, {
        message: 'endpoint must be a valid Azure Cosmos DB account URL (https://<account>.documents.azure.com:443/)',
    }),
    __metadata("design:type", String)
], AzureCosmosKeyCredentialsDTO.prototype, "endpoint", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Cosmos DB account primary master key (base64, ~88 chars). Find under Keys in the Azure portal.',
        example: 'C2y6yDjf5/R+ob0N8A7Cgv30VRDJIWEHLM+4QDU5DE2nQ9nDuVTqobD4b8mGGyPMbIZnqyMsEcaGQy67XIw/Jw==',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(32, 256),
    (0, class_validator_1.Matches)(/^[A-Za-z0-9+/=]{32,256}$/, {
        message: 'key must be a valid base64 Cosmos DB master key',
    }),
    __metadata("design:type", String)
], AzureCosmosKeyCredentialsDTO.prototype, "key", void 0);
