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
exports.AzureBlobCredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials for an Azure Blob Storage ConnectorInstance (authType=AZURE_BLOB_KEY).
 * `accountName` is non-sensitive (visible in URLs); `accountKey` is the shared
 * key from the Storage Account → Access Keys blade. svc stores accountName in
 * metadata and accountKey in Vault — see splitCredsJson(AZURE_BLOB_KEY).
 *
 * Spec: docs/superpowers/specs/2026-05-16-connectors-settings-redesign.md §5 Phase 6.
 */
class AzureBlobCredentialsDTO {
    accountName;
    accountKey;
}
exports.AzureBlobCredentialsDTO = AzureBlobCredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Azure Storage Account name (3-24 lowercase alphanumeric).',
        example: 'mykineticfluxstorage',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(3, 24),
    __metadata("design:type", String)
], AzureBlobCredentialsDTO.prototype, "accountName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Azure Storage Account shared key (base64). Find under Storage Account → Access Keys.',
        example: 'EXAMPLE_BASE64_KEY_88_CHARS_LONG=',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 1024),
    __metadata("design:type", String)
], AzureBlobCredentialsDTO.prototype, "accountKey", void 0);
