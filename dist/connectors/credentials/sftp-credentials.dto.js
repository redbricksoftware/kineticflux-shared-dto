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
exports.SftpCredentialsDTO = exports.SFTP_AUTH_MODES = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
exports.SFTP_AUTH_MODES = [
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
class SftpCredentialsDTO {
    host;
    port;
    username;
    hostKeyFingerprint;
    authMode;
    password;
    privateKey;
    passphrase;
}
exports.SftpCredentialsDTO = SftpCredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Hostname or IPv4 address of the SFTP server.', example: 'sftp.partner.example.com' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^[A-Za-z0-9.-]{1,253}$/, { message: 'host must be a valid hostname or IPv4 (max 253 chars)' }),
    __metadata("design:type", String)
], SftpCredentialsDTO.prototype, "host", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'TCP port. Default 22.', example: 22 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(65535),
    __metadata("design:type", Number)
], SftpCredentialsDTO.prototype, "port", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'SFTP username.', example: 'svc_kineticflux' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 128),
    __metadata("design:type", String)
], SftpCredentialsDTO.prototype, "username", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Pinned SHA256 fingerprint of the server host key. When null/omitted, the runner connects without host verification and logs an audit line. Strongly recommended in production.',
        example: 'SHA256:abc...',
        nullable: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^SHA256:[A-Za-z0-9+/=]{32,128}$/, {
        message: 'hostKeyFingerprint must look like "SHA256:<base64>"',
    }),
    __metadata("design:type", Object)
], SftpCredentialsDTO.prototype, "hostKeyFingerprint", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Auth mode discriminator.', enum: exports.SFTP_AUTH_MODES }),
    (0, class_validator_1.IsEnum)(['password', 'ssh_key', 'ssh_key_with_passphrase']),
    __metadata("design:type", String)
], SftpCredentialsDTO.prototype, "authMode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: "Password. Required when authMode='password'." }),
    (0, class_validator_1.ValidateIf)((o) => o.authMode === 'password'),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 1024),
    __metadata("design:type", String)
], SftpCredentialsDTO.prototype, "password", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: "PEM-encoded private key. Required when authMode includes 'ssh_key'.",
    }),
    (0, class_validator_1.ValidateIf)((o) => o.authMode === 'ssh_key' || o.authMode === 'ssh_key_with_passphrase'),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^-----BEGIN /m, { message: 'privateKey must be a PEM-encoded key' }),
    (0, class_validator_1.Length)(1, 16 * 1024),
    __metadata("design:type", String)
], SftpCredentialsDTO.prototype, "privateKey", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: "Passphrase for the private key. Required when authMode='ssh_key_with_passphrase'.",
    }),
    (0, class_validator_1.ValidateIf)((o) => o.authMode === 'ssh_key_with_passphrase'),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 256),
    __metadata("design:type", String)
], SftpCredentialsDTO.prototype, "passphrase", void 0);
