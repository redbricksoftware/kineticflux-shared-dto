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

/**
 * PayPal API environment. Values are lowercase by vendor contract — they select
 * the API base host (sandbox vs live); the runner's token mint depends on the
 * exact literal, so do NOT uppercase these.
 */
export enum PaypalEnvironmentENUM {
  SANDBOX = 'sandbox',
  LIVE = 'live',
}

export class PaypalOAuth2CredentialsDTO {
  @ApiProperty({
    description: 'PayPal API environment. Use "sandbox" for testing, "live" for production.',
    enum: PaypalEnvironmentENUM,
    example: PaypalEnvironmentENUM.SANDBOX,
  })
  @IsEnum(PaypalEnvironmentENUM)
  environment!: PaypalEnvironmentENUM;

  @ApiProperty({
    description: 'PayPal application client ID.',
    example: 'AaBbCcDdEeFfGgHhIiJjKk1234567890_abcdefgh',
  })
  @IsString()
  @Length(20, 200)
  clientId!: string;

  @ApiProperty({
    description: 'PayPal application client secret.',
    example: 'EeLLfFgGhHiIjJkKlLmMnN1234567890_abcde',
  })
  @IsString()
  @Length(20, 200)
  clientSecret!: string;
}
