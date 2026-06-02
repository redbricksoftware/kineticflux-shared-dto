import { IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class IntercomAccessTokenCredentialsDTO {
  @ApiProperty({
    description: 'Intercom access token (long-lived). Generated in the Intercom Developer Hub under Settings → Access Tokens.',
    example: '••••',
  })
  @IsString()
  @Length(10, 4096)
  accessToken: string;
}
