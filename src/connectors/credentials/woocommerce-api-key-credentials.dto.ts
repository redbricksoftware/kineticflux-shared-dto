import { IsString, Length, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IsPublicUrl } from '../../validators/isPublicUrl.validator.js';

/**
 * Credentials for a WooCommerce ConnectorInstance
 * (authType=WOOCOMMERCE_API_KEY).
 *
 * Three-field shape: storeUrl (metadata) + consumerKey (Vault) + consumerSecret (Vault).
 * WooCommerce REST API v3 authenticates via HTTP Basic auth using consumerKey as
 * the username and consumerSecret as the password.
 *
 * Field classification (metadata vs Vault — splitCredsByClassification):
 *   - storeUrl       → metadata (text-typed, non-secret)
 *   - consumerKey    → Vault (password-typed secret)
 *   - consumerSecret → Vault (password-typed secret)
 *
 * Resolved envelope:
 * `{ authType: 'WOOCOMMERCE_API_KEY', creds: { storeUrl, consumerKey, consumerSecret } }`.
 *
 * Audit ref: 2026-05-29-runner-connectors-security.md [CRITICAL]
 */
export class WoocommerceApiKeyCredentialsDTO {
  @ApiProperty({
    description: 'WooCommerce store URL, e.g. https://mystore.com.',
    example: 'https://mystore.com',
  })
  @IsPublicUrl({ protocols: ['https'] })
  @MaxLength(2048)
  storeUrl!: string;

  @ApiProperty({
    description:
      'WooCommerce REST API consumer key. Generate at WooCommerce → Settings → Advanced → REST API. Stored as a secret.',
    example: 'ck_abc123',
  })
  @IsString()
  @Length(1, 512)
  consumerKey!: string;

  @ApiProperty({
    description:
      'WooCommerce REST API consumer secret. Generated alongside the consumer key. Stored as a secret.',
    example: 'cs_abc123',
  })
  @IsString()
  @Length(1, 512)
  consumerSecret!: string;
}
