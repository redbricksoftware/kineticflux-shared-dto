import { IsEnum, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Credentials for a PayPal ConnectorInstance with authType=PAYPAL_OAUTH2.
 * Pure server-to-server client_credentials grant — no browser flow.
 *
 * The user supplies these three fields via the connector modal. svc validates
 * by minting a test token at save time. The accessToken is NOT stored here
 * because it is minted JIT during credential resolution — Vault only stores
 * clientSecret; instance.metadata stores environment and clientId.
 *
 * Resolved at runtime into { authType: 'PAYPAL_OAUTH2', creds: {
 *   environment, clientId, clientSecret, accessToken } }.
 */
export class PaypalOAuth2CredentialsDTO {
  @ApiProperty({
    description: 'PayPal API environment. Use "sandbox" for testing, "live" for production.',
    enum: ['sandbox', 'live'],
    example: 'sandbox',
  })
  @IsEnum(['sandbox', 'live'])
  environment: 'sandbox' | 'live';

  @ApiProperty({
    description: 'PayPal application client ID.',
    example: 'AaBbCcDdEeFfGgHhIiJjKk1234567890_abcdefgh',
  })
  @IsString()
  @Length(20, 200)
  clientId: string;

  @ApiProperty({
    description: 'PayPal application client secret.',
    example: 'EeLLfFgGhHiIjJkKlLmMnN1234567890_abcde',
  })
  @IsString()
  @Length(20, 200)
  clientSecret: string;
}
