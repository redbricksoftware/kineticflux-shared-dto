import { IsString, Length, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IsPublicUrl } from '../../validators/isPublicUrl.validator.js';

/**
 * Credentials for an LDAP ConnectorInstance (authType=LDAP_BIND).
 *
 * Three-field shape: url (metadata) + bindDN (metadata) + bindPassword (Vault).
 * The runner constructs an `ldapts` Client against the url, performs a simple
 * bind with bindDN + bindPassword, runs the action, and always unbinds in
 * a finally block.
 *
 * NOTE: The cloud runner targets PUBLICLY-REACHABLE LDAPS endpoints
 * (e.g. JumpCloud `ldaps://ldap.jumpcloud.com:636`).  Private-network
 * corporate LDAP via the on-prem agent runner is future work — the SSRF
 * guard correctly blocks private hosts for cloud instances.
 *
 * Field classification (metadata vs Vault — splitCredsByClassification):
 *   - url          → metadata (text-typed, non-secret — the endpoint URL)
 *   - bindDN       → metadata (text-typed, non-secret — the bind distinguished name)
 *   - bindPassword → Vault (password-typed, secret)
 *
 * Resolved envelope:
 * `{ authType: 'LDAP_BIND', creds: { url: string, bindDN: string, bindPassword: string } }`.
 *
 * The bindPassword MUST NOT appear in any log or error message.
 * The runner performs the bind itself — svc never calls the LDAP server.
 */
export class LdapBindCredentialsDTO {
  @ApiProperty({
    description:
      'LDAP server URL (e.g. ldaps://ldap.jumpcloud.com:636). Must be a publicly-reachable endpoint. Stored as metadata (non-secret).',
    example: 'ldaps://ldap.jumpcloud.com:636',
  })
  @IsPublicUrl({ protocols: ['ldap', 'ldaps'] })
  @MaxLength(2048)
  url!: string;

  @ApiProperty({
    description:
      'Bind DN — the distinguished name used to authenticate (e.g. uid=svc,ou=Users,o=...,dc=jumpcloud,dc=com). Stored as metadata (non-secret).',
    example: 'uid=svc,ou=Users,o=abc123,dc=jumpcloud,dc=com',
  })
  @IsString()
  @Length(1, 1024)
  bindDN!: string;

  @ApiProperty({
    description:
      'Bind password for the bind DN. Stored as a secret in Vault. Never included in logs or error messages.',
    example: 'sup3r-s3cr3t',
  })
  @IsString()
  @Length(1, 1024)
  bindPassword!: string;
}
