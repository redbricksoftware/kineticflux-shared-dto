import { IsString, Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Credentials for a Linear ConnectorInstance (authType=LINEAR_API_KEY).
 *
 * Personal API keys are generated in Linear Settings → API → Personal API keys.
 * The key starts with `lin_api_` and is stored entirely in Vault. Authenticated
 * via Bearer token against `https://api.linear.app/graphql`.
 */
export class LinearApiKeyCredentialsDTO {
  @ApiProperty({
    description: 'Linear personal API key. Must start with `lin_api_`. Generated under Linear Settings → API → Personal API keys.',
    example: 'lin_api_••••',
  })
  @IsString()
  @Matches(/^lin_api_/, { message: 'API key must start with lin_api_' })
  @Length(20, 4096)
  apiKey!: string;
}
