import { IsString, Length, Matches } from 'class-validator';

export class ShopifyAccessTokenCredentialsDTO {
  @IsString()
  @Matches(/^[a-z0-9][a-z0-9-]{0,61}[a-z0-9]\.myshopify\.com$/, {
    message: 'shop must be a valid *.myshopify.com domain',
  })
  @Length(1, 128)
  shop: string;

  @IsString()
  @Length(10, 4096)
  accessToken: string;
}
