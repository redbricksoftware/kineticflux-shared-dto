import { IsEmail, IsString, Length, Matches } from 'class-validator';

export class JiraApiTokenCredentialsDTO {
  @IsString()
  @Matches(/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.atlassian\.net$/i, {
    message: 'domain must be a valid *.atlassian.net hostname',
  })
  @Length(1, 128)
  domain: string;

  @IsString()
  @IsEmail()
  @Length(1, 320)
  email: string;

  @IsString()
  @Length(10, 4096)
  apiToken: string;
}
