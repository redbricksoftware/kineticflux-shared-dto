import { IsString, Length } from 'class-validator';

export class IntercomAccessTokenCredentialsDTO {
  @IsString()
  @Length(10, 4096)
  accessToken: string;
}
