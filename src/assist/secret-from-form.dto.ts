import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';

export class SecretFromFormDTO {
  @IsString()
  @IsUUID()
  @ApiProperty({ description: 'AssistMessage row that owns the form-prompt block' })
  messageId!: string;

  @IsString()
  @IsUUID()
  @ApiProperty({ description: 'callId from the form-prompt' })
  callId!: string;

  @IsString()
  @MaxLength(255)
  @ApiProperty({ description: 'Field name within the form descriptor' })
  fieldName!: string;

  @IsString()
  @MaxLength(64000)
  @ApiProperty({ description: 'Plaintext secret value. Encrypted server-side; never logged or returned.' })
  secretValue!: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  @ApiProperty({ required: false, description: 'Optional human label shown in SecretRef UI' })
  displayName?: string;
}
