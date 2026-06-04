import { IsEmail, IsString, Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class JiraApiTokenCredentialsDTO {
  @ApiProperty({
    description: 'Jira Cloud site hostname (*.atlassian.net). Identifies the tenant for every API call.',
    example: 'mycompany.atlassian.net',
  })
  @IsString()
  @Matches(/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.atlassian\.net$/i, {
    message: 'domain must be a valid *.atlassian.net hostname',
  })
  @Length(1, 128)
  domain!: string;

  @ApiProperty({
    description: 'Atlassian account email address associated with the API token.',
    example: 'integration@example.com',
  })
  @IsString()
  @IsEmail()
  @Length(1, 320)
  email!: string;

  @ApiProperty({
    description: 'Atlassian API token. Generated at id.atlassian.com → Security → API tokens.',
    example: '••••',
  })
  @IsString()
  @Length(10, 4096)
  apiToken!: string;
}
