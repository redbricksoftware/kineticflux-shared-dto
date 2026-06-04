import { IsString, Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ShopifyAccessTokenCredentialsDTO {
  @ApiProperty({
    description: 'Shopify store domain (*.myshopify.com). Identifies the store for every Admin API call.',
    example: 'my-store.myshopify.com',
  })
  @IsString()
  @Matches(/^[a-z0-9][a-z0-9-]{0,61}[a-z0-9]\.myshopify\.com$/, {
    message: 'shop must be a valid *.myshopify.com domain',
  })
  @Length(1, 128)
  shop!: string;

  @ApiProperty({
    description: 'Shopify Admin API access token (private app or custom app). Sent as the X-Shopify-Access-Token header.',
    example: '••••',
  })
  @IsString()
  @Length(10, 4096)
  accessToken!: string;
}
