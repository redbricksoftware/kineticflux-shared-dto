import { IsString, Length } from 'class-validator';

export class JiraOAuth2CredentialsDTO {
  @IsString()
  @Length(20, 4096)
  accessToken: string;

  @IsString()
  @Length(20, 4096)
  refreshToken: string;
}
