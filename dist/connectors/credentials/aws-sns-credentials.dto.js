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
 * Credentials for an AWS SNS ConnectorInstance.
 *
 * Three fields: access key ID (public, starts with `AKIA`), secret access
 * key (Vault), and region (e.g. `us-east-1`). The runner's sms-send AWS SNS
 * client signs each Publish request with SigV4 using the resolved pair.
 *
 * Resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'AWS_SNS', creds: { accessKeyId, secretAccessKey, region } }.
 *
 * Why a vendor-specific DTO instead of reusing S3CredentialsDTO: S3's
 * resolved shape requires `bucket`, which has no meaning for SNS. Treating
 * SNS as its own envelope keeps `bucket` non-optional everywhere it's
 * needed and avoids leaking S3 vocabulary into messaging code paths.
 *
 * Spec: meta/docs/superpowers/specs/2026-05-19-standalone-component-credential-ux-design.md
 */
export class AwsSnsCredentialsDTO {
    accessKeyId;
    secretAccessKey;
    region;
}
__decorate([
    ApiProperty({
        description: 'AWS access key ID (starts with AKIA, followed by 16 uppercase alphanumerics). Public identifier.',
        example: 'AKIAEXAMPLEEXAMPLE12',
    }),
    IsString(),
    Length(20, 20),
    Matches(/^AKIA[0-9A-Z]{16}$/, { message: 'accessKeyId must be the literal "AKIA" prefix followed by 16 uppercase alphanumerics' }),
    __metadata("design:type", String)
], AwsSnsCredentialsDTO.prototype, "accessKeyId", void 0);
__decorate([
    ApiProperty({
        description: 'AWS secret access key (40 base64-ish chars). Stored as a secret.',
        example: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
    }),
    IsString(),
    Length(40, 64),
    __metadata("design:type", String)
], AwsSnsCredentialsDTO.prototype, "secretAccessKey", void 0);
__decorate([
    ApiProperty({
        description: 'AWS region for the SNS endpoint (e.g. us-east-1). SNS endpoints are region-scoped.',
        example: 'us-east-1',
    }),
    IsString(),
    Length(1, 64),
    __metadata("design:type", String)
], AwsSnsCredentialsDTO.prototype, "region", void 0);
