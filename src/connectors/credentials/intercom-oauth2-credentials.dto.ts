import { IsString, Length } from 'class-validator';

export class IntercomOAuth2CredentialsDTO {
  @IsString()
  @Length(10, 4096)
  accessToken: string;
}
