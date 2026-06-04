import { IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

// Near-identical to IntercomOAuth2CredentialsDTO — Intercom supports both a long-lived
// access token (manually generated in the Developer Hub) and a short-lived OAuth2
// access token (produced by the authorization-code flow). Kept as separate DTOs
// intentionally so each auth type has its own validation context and Swagger schema.
// See also: intercom-oauth2-credentials.dto.ts
export class IntercomAccessTokenCredentialsDTO {
  @ApiProperty({
    description: 'Intercom access token (long-lived). Generated in the Intercom Developer Hub under Settings → Access Tokens.',
    example: '••••',
  })
  @IsString()
  @Length(10, 4096)
  accessToken!: string;
}
