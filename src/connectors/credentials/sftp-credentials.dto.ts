import {
  IsEnum, IsInt, IsOptional, IsString, Length, Matches, Max, Min, ValidateIf,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsPublicHost } from '../../validators/isPublicHost.validator.js';

export type SftpAuthMode = 'password' | 'ssh_key' | 'ssh_key_with_passphrase';

export const SFTP_AUTH_MODES = [
  'password',
  'ssh_key',
  'ssh_key_with_passphrase',
] as const;

/**
 * Credentials for an SFTP ConnectorInstance. Stored encrypted in
 * ConnectorInstance.credsJson by the existing svc machinery. The auth mode
 * is a discriminator embedded in the DTO body; the catalog-level
 * ConnectorAuthTypeENUM is the umbrella value 'SFTP'.
 *
 * Spec: docs/superpowers/specs/2026-05-11-sftp-connector-design.md §3.3
 */
export class SftpCredentialsDTO {
  @ApiProperty({ description: 'Public hostname or IPv4 address of the SFTP server.', example: 'sftp.partner.example.com' })
  @IsString()
  @Matches(/^[A-Za-z0-9.-]{1,253}$/, { message: 'host must be a valid hostname or IPv4 (max 253 chars)' })
  @IsPublicHost()
  host!: string;

  @ApiPropertyOptional({ description: 'TCP port. Default 22.', example: 22 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(65535)
  port?: number;

  @ApiProperty({ description: 'SFTP username.', example: 'svc_kineticflux' })
  @IsString()
  @Length(1, 128)
  username!: string;

  @ApiPropertyOptional({
    description: 'Pinned SHA256 fingerprint of the server host key. When null/omitted, the runner connects without host verification and logs an audit line. Strongly recommended in production.',
    example: 'SHA256:47DEQpj8HBSa+/TImW+5JCeuQeRkm5NMpJWZG3hSuFU=',
    nullable: true,
  })
  @IsOptional()
  @Matches(/^SHA256:[A-Za-z0-9+/=]{32,128}$/, {
    message: 'hostKeyFingerprint must look like "SHA256:<base64>"',
  })
  hostKeyFingerprint?: string | null;

  @ApiProperty({ description: 'Auth mode discriminator.', enum: SFTP_AUTH_MODES })
  @IsEnum(['password', 'ssh_key', 'ssh_key_with_passphrase'])
  authMode!: SftpAuthMode;

  @ApiPropertyOptional({ description: "Password. Required when authMode='password'." })
  @ValidateIf((o) => o.authMode === 'password')
  @IsString()
  @Length(1, 1024)
  password?: string;

  @ApiPropertyOptional({
    description: "PEM-encoded private key. Required when authMode includes 'ssh_key'.",
  })
  @ValidateIf((o) => o.authMode === 'ssh_key' || o.authMode === 'ssh_key_with_passphrase')
  @IsString()
  @Matches(/^-----BEGIN /m, { message: 'privateKey must be a PEM-encoded key' })
  @Length(1, 16 * 1024)
  privateKey?: string;

  @ApiPropertyOptional({
    description: "Passphrase for the private key. Required when authMode='ssh_key_with_passphrase'.",
  })
  @ValidateIf((o) => o.authMode === 'ssh_key_with_passphrase')
  @IsString()
  @Length(1, 256)
  passphrase?: string;
}
