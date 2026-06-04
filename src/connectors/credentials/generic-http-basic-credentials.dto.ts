import { IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Credentials for a generic_http ConnectorInstance with authType=BASIC.
 * Both fields persisted to the linked Vault SecretRef (username is co-located
 * with password rather than metadata to keep them inseparable per the SFTP
 * "entire DTO → Vault" precedent for fields you never want to display).
 *
 * Resolved at runtime into { vendor: 'generic_http', authType: 'BASIC', creds: { username, password } }.
 *
 * Spec: docs/superpowers/specs/2026-05-17-connectors-phase-4-http-request-design.md §2.4
 */
export class GenericHttpBasicCredentialsDTO {
  @ApiProperty({
    description: 'HTTP Basic auth username.',
    example: 'svc-account',
  })
  @IsString()
  @Length(1, 256)
  username!: string;

  @ApiProperty({
    description: 'HTTP Basic auth password.',
    example: 'hunter2',
  })
  @IsString()
  @Length(1, 1024)
  password!: string;
}
