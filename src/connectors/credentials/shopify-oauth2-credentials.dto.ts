import { IsString, Length } from 'class-validator';

export class ShopifyOAuth2CredentialsDTO {
  @IsString()
  @Length(10, 4096)
  accessToken: string;
}
