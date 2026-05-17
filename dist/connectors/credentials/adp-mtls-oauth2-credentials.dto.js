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
exports.AdpMTLSOAuth2CredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const PEM_CERT_PATTERN = /^-----BEGIN CERTIFICATE-----[\s\S]+-----END CERTIFICATE-----\s*$/;
const PEM_KEY_PATTERN = /^-----BEGIN (?:RSA |EC |ENCRYPTED )?PRIVATE KEY-----[\s\S]+-----END (?:RSA |EC |ENCRYPTED )?PRIVATE KEY-----\s*$/;
/**
 * Credentials for an ADP ConnectorInstance (authType=MTLS_OAUTH2).
 * Stored encrypted in ConnectorInstance.credsJson by the existing svc
 * machinery; resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'MTLS_OAUTH2', creds: { clientId, clientSecret, certificatePem, privateKeyPem, tokenUrl } }.
 *
 * Spec: docs/superpowers/specs/2026-05-16-connectors-settings-redesign.md §5 Phase 3
 */
class AdpMTLSOAuth2CredentialsDTO {
    clientId;
    clientSecret;
    certificatePem;
    privateKeyPem;
    tokenUrl;
}
exports.AdpMTLSOAuth2CredentialsDTO = AdpMTLSOAuth2CredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ADP OAuth2 client ID.' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 256),
    __metadata("design:type", String)
], AdpMTLSOAuth2CredentialsDTO.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ADP OAuth2 client secret.' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 512),
    __metadata("design:type", String)
], AdpMTLSOAuth2CredentialsDTO.prototype, "clientSecret", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'PEM-encoded client certificate used for ADP mTLS.',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(50, 16384),
    (0, class_validator_1.Matches)(PEM_CERT_PATTERN, {
        message: 'certificatePem must be a PEM-encoded certificate',
    }),
    __metadata("design:type", String)
], AdpMTLSOAuth2CredentialsDTO.prototype, "certificatePem", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'PEM-encoded private key for the client certificate.',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(50, 16384),
    (0, class_validator_1.Matches)(PEM_KEY_PATTERN, {
        message: 'privateKeyPem must be a PEM-encoded private key',
    }),
    __metadata("design:type", String)
], AdpMTLSOAuth2CredentialsDTO.prototype, "privateKeyPem", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'OAuth2 token endpoint URL. Defaults to https://accounts.adp.com/auth/oauth/v2/token.',
        example: 'https://accounts.adp.com/auth/oauth/v2/token',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsUrl)({ require_protocol: true, protocols: ['https'] }),
    __metadata("design:type", String)
], AdpMTLSOAuth2CredentialsDTO.prototype, "tokenUrl", void 0);
