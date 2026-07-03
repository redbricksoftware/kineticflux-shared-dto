var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsEnum, IsInt, IsOptional, IsString, Length, Matches, Max, Min, ValidateIf, } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsPublicHost } from '../../validators/isPublicHost.validator.js';
export const SFTP_AUTH_MODES = [
    'password',
    'ssh_key',
    'ssh_key_with_passphrase',
];
/**
 * Credentials for an SFTP ConnectorInstance. Stored encrypted in
 * ConnectorInstance.credsJson by the existing svc machinery. The auth mode
 * is a discriminator embedded in the DTO body; the catalog-level
 * ConnectorAuthTypeENUM is the umbrella value 'SFTP'.
 *
 * Spec: docs/superpowers/specs/2026-05-11-sftp-connector-design.md §3.3
 */
export class SftpCredentialsDTO {
    host;
    port;
    username;
    hostKeyFingerprint;
    authMode;
    password;
    privateKey;
    passphrase;
}
__decorate([
    ApiProperty({ description: 'Public hostname or IPv4 address of the SFTP server.', example: 'sftp.partner.example.com' }),
    IsString(),
    Matches(/^[A-Za-z0-9.-]{1,253}$/, { message: 'host must be a valid hostname or IPv4 (max 253 chars)' }),
    IsPublicHost(),
    __metadata("design:type", String)
], SftpCredentialsDTO.prototype, "host", void 0);
__decorate([
    ApiPropertyOptional({ description: 'TCP port. Default 22.', example: 22 }),
    IsOptional(),
    IsInt(),
    Min(1),
    Max(65535),
    __metadata("design:type", Number)
], SftpCredentialsDTO.prototype, "port", void 0);
__decorate([
    ApiProperty({ description: 'SFTP username.', example: 'svc_kineticflux' }),
    IsString(),
    Length(1, 128),
    __metadata("design:type", String)
], SftpCredentialsDTO.prototype, "username", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Pinned SHA256 fingerprint of the server host key. When null/omitted, the runner connects without host verification and logs an audit line. Strongly recommended in production.',
        example: 'SHA256:47DEQpj8HBSa+/TImW+5JCeuQeRkm5NMpJWZG3hSuFU=',
        nullable: true,
    }),
    IsOptional(),
    Matches(/^SHA256:[A-Za-z0-9+/=]{32,128}$/, {
        message: 'hostKeyFingerprint must look like "SHA256:<base64>"',
    }),
    __metadata("design:type", Object)
], SftpCredentialsDTO.prototype, "hostKeyFingerprint", void 0);
__decorate([
    ApiProperty({ description: 'Auth mode discriminator.', enum: SFTP_AUTH_MODES }),
    IsEnum(['password', 'ssh_key', 'ssh_key_with_passphrase']),
    __metadata("design:type", String)
], SftpCredentialsDTO.prototype, "authMode", void 0);
__decorate([
    ApiPropertyOptional({ description: "Password. Required when authMode='password'." }),
    ValidateIf((o) => o.authMode === 'password'),
    IsString(),
    Length(1, 1024),
    __metadata("design:type", String)
], SftpCredentialsDTO.prototype, "password", void 0);
__decorate([
    ApiPropertyOptional({
        description: "PEM-encoded private key. Required when authMode includes 'ssh_key'.",
    }),
    ValidateIf((o) => o.authMode === 'ssh_key' || o.authMode === 'ssh_key_with_passphrase'),
    IsString(),
    Matches(/^-----BEGIN /m, { message: 'privateKey must be a PEM-encoded key' }),
    Length(1, 16 * 1024),
    __metadata("design:type", String)
], SftpCredentialsDTO.prototype, "privateKey", void 0);
__decorate([
    ApiPropertyOptional({
        description: "Passphrase for the private key. Required when authMode='ssh_key_with_passphrase'.",
    }),
    ValidateIf((o) => o.authMode === 'ssh_key_with_passphrase'),
    IsString(),
    Length(1, 256),
    __metadata("design:type", String)
], SftpCredentialsDTO.prototype, "passphrase", void 0);
