var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsOptional, IsString, Length, Matches } from 'class-validator';
import { IsPublicUrl } from '../../validators/isPublicUrl.validator.js';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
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
export class AdpMTLSOAuth2CredentialsDTO {
    clientId;
    clientSecret;
    certificatePem;
    privateKeyPem;
    tokenUrl;
}
__decorate([
    ApiProperty({ description: 'ADP OAuth2 client ID.' }),
    IsString(),
    Length(1, 256),
    __metadata("design:type", String)
], AdpMTLSOAuth2CredentialsDTO.prototype, "clientId", void 0);
__decorate([
    ApiProperty({ description: 'ADP OAuth2 client secret.' }),
    IsString(),
    Length(1, 512),
    __metadata("design:type", String)
], AdpMTLSOAuth2CredentialsDTO.prototype, "clientSecret", void 0);
__decorate([
    ApiProperty({
        description: 'PEM-encoded client certificate used for ADP mTLS.',
    }),
    IsString(),
    Length(50, 16384),
    Matches(PEM_CERT_PATTERN, {
        message: 'certificatePem must be a PEM-encoded certificate',
    }),
    __metadata("design:type", String)
], AdpMTLSOAuth2CredentialsDTO.prototype, "certificatePem", void 0);
__decorate([
    ApiProperty({
        description: 'PEM-encoded private key for the client certificate.',
    }),
    IsString(),
    Length(50, 16384),
    Matches(PEM_KEY_PATTERN, {
        message: 'privateKeyPem must be a PEM-encoded private key',
    }),
    __metadata("design:type", String)
], AdpMTLSOAuth2CredentialsDTO.prototype, "privateKeyPem", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'OAuth2 token endpoint URL. Defaults to https://accounts.adp.com/auth/oauth/v2/token.',
        example: 'https://accounts.adp.com/auth/oauth/v2/token',
    }),
    IsOptional(),
    IsString(),
    IsPublicUrl({ protocols: ['https'] }),
    __metadata("design:type", String)
], AdpMTLSOAuth2CredentialsDTO.prototype, "tokenUrl", void 0);
