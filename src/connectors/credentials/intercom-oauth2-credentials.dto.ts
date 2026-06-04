import { IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

// Near-identical to IntercomAccessTokenCredentialsDTO — Intercom supports both a long-lived
// access token (manually generated in the Developer Hub) and a short-lived OAuth2
// access token (produced by the authorization-code flow). Kept as separate DTOs
// intentionally so each auth type has its own validation context and Swagger schema.
// See also: intercom-access-token-credentials.dto.ts
export class IntercomOAuth2CredentialsDTO {
  @ApiProperty({
    description: 'Intercom OAuth2 access token. Produced by the authorization-code flow in svc; stored in Vault.',
    example: '••••',
  })
  @IsString()
  @Length(10, 4096)
  accessToken!: string;
}
