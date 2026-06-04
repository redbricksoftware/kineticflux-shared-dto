import { IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ShopifyOAuth2CredentialsDTO {
  @ApiProperty({
    description: 'Shopify OAuth2 access token. Produced by the authorization-code flow; non-expiring (offline access token). Sent as the X-Shopify-Access-Token header.',
    example: '••••',
  })
  @IsString()
  @Length(10, 4096)
  accessToken!: string;
}
