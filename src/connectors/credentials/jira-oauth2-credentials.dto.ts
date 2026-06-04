import { IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class JiraOAuth2CredentialsDTO {
  @ApiProperty({
    description: 'Jira OAuth2 access token. Short-lived; used as Bearer token on every Atlassian REST API call.',
    example: '••••',
  })
  @IsString()
  @Length(20, 4096)
  accessToken!: string;

  @ApiProperty({
    description: 'Jira OAuth2 refresh token. Used to obtain a new access token when the current one expires.',
    example: '••••',
  })
  @IsString()
  @Length(20, 4096)
  refreshToken!: string;
}
