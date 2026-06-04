import { IsEmail, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Credentials supplied by the user in the ZoomInfo connector modal.
 *
 * ZoomInfo uses PKI / JWT server-to-server authentication — there is NO
 * browser-based authorization-code flow. The user provides three values:
 *   - username   — ZoomInfo account username (non-secret, stored in instance.metadata)
 *   - clientId   — ZoomInfo API client ID (non-secret, stored in instance.metadata)
 *   - privateKey — RSA private key in PEM format (sensitive; stored in Vault)
 *
 * Auth flow:
 *   1. Build a JWT signed with RS256 using the privateKey. Claims:
 *      `{ aud: "enterprise_api", iss: "kineticflux", username, client_id, iat, exp }`
 *   2. POST that JWT as `Authorization: Bearer {clientJWT}` to
 *      `https://api.zoominfo.com/authenticate`
 *   3. The response `{ jwt }` contains the actual ZoomInfo access token (~60 min lifetime).
 *   4. Use `Authorization: Bearer {jwt}` against `https://api.zoominfo.com/`.
 *
 * NOTE: `accessToken` is intentionally absent from this DTO. The ZoomInfo JWT is
 * minted JIT at test time and at every flow run — it is never persisted in Vault.
 *
 * Vault stores only: `{ privateKey }`.
 * Instance metadata stores: `{ username, clientId }`.
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'ZOOMINFO_PKI', creds: { username, clientId, accessToken } }`.
 *
 * API base: `https://api.zoominfo.com/`
 * Docs: https://api.zoominfo.com/docs
 */
export class ZoominfoPkiCredentialsDTO {
  @ApiProperty({
    description:
      'ZoomInfo account username (email address). Non-secret — stored in instance.metadata.',
    example: 'user@example.com',
  })
  @IsString()
  @IsEmail()
  @Length(3, 256)
  username!: string;

  @ApiProperty({
    description:
      'ZoomInfo API client ID. Non-secret — stored in instance.metadata. ' +
      'Obtain from the ZoomInfo Developers portal.',
    example: 'my-client-id',
  })
  @IsString()
  @Length(1, 256)
  clientId!: string;

  @ApiProperty({
    description:
      'RSA private key in PEM format (sensitive — stored in Vault). ' +
      'Must be the private key registered in the ZoomInfo developer portal for PKI authentication. ' +
      'Generate with: openssl genrsa 2048 | openssl pkcs8 -topk8 -nocrypt',
    example: '-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9...\n-----END PRIVATE KEY-----',
  })
  @IsString()
  @Length(100, 32768)
  privateKey!: string;
}
