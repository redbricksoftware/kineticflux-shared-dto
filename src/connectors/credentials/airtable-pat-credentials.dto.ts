import { IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Credentials for an Airtable ConnectorInstance (authType=AIRTABLE_PAT).
 * Stored encrypted in ConnectorInstance.credsJson by the existing svc machinery;
 * resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'AIRTABLE_PAT', creds: { token } }.
 *
 * The token is generated from airtable.com/create/tokens and takes the form
 * `pat*`. The entire payload lives in Vault — there are no non-secret fields
 * that need to live in instance.metadata for this authType.
 */
export class AirtablePatCredentialsDTO {
  @ApiProperty({
    description: 'Airtable personal access token (pat*) from airtable.com/create/tokens.',
    example: 'patXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
  })
  @IsString()
  @Length(20, 4096)
  token!: string;
}
