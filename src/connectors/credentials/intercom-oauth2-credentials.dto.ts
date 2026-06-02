import { IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class IntercomOAuth2CredentialsDTO {
  @ApiProperty({
    description: 'Intercom OAuth2 access token. Produced by the authorization-code flow in svc; stored in Vault.',
    example: '••••',
  })
  @IsString()
  @Length(10, 4096)
  accessToken: string;
}
