var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsIn, IsOptional, IsString, Length, Matches } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
/** Their hosts are in runner/src/connectors/adp/adp-regions.ts and svc/src/connectors/internal/adpRegions.ts. */
const ADP_REGIONS = ['na', 'eu'];
const PEM_CERT_PATTERN = /^-----BEGIN CERTIFICATE-----[\s\S]+-----END CERTIFICATE-----\s*$/;
const PEM_KEY_PATTERN = /^-----BEGIN (?:RSA |EC |ENCRYPTED )?PRIVATE KEY-----[\s\S]+-----END (?:RSA |EC |ENCRYPTED )?PRIVATE KEY-----\s*$/;
/**
 * Credentials for an ADP ConnectorInstance (authType=MTLS_OAUTH2).
 * Only svc uses them (AdpProxyService); they never reach the runner.
 *
 * Spec: docs/superpowers/specs/2026-05-16-connectors-settings-redesign.md §5 Phase 3
 */
export class AdpMTLSOAuth2CredentialsDTO {
    clientId;
    clientSecret;
    certificatePem;
    privateKeyPem;
    privateKeyPassphrase;
    region;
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
        description: 'Passphrase of the private key. Only for an encrypted key.',
    }),
    IsOptional(),
    IsString(),
    Length(0, 1024),
    __metadata("design:type", String)
], AdpMTLSOAuth2CredentialsDTO.prototype, "privateKeyPassphrase", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Where ADP hosts the organization: na (North America, the default) or eu (outside of it). It sets the hosts for both the token and the data.',
        enum: ADP_REGIONS,
    }),
    IsOptional(),
    IsIn(ADP_REGIONS),
    __metadata("design:type", Object)
], AdpMTLSOAuth2CredentialsDTO.prototype, "region", void 0);
