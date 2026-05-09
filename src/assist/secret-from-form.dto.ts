import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';

export class SecretFromFormDTO {
  @IsString()
  @IsUUID()
  @ApiProperty({
    description: 'AssistMessage row that owns the form-prompt block this secret originates from.',
    example: '11111111-2222-3333-4444-555555555555',
    type: String,
    format: 'uuid',
  })
  messageId!: string;

  @IsString()
  @IsUUID()
  @ApiProperty({
    description: 'callId from the form-prompt block.',
    example: '66666666-7777-8888-9999-aaaaaaaaaaaa',
    type: String,
    format: 'uuid',
  })
  callId!: string;

  @IsString()
  @MaxLength(255)
  @ApiProperty({
    description: 'Field name within the form descriptor (matches AssistFormField.name).',
    example: 'apiKey',
    type: String,
    maxLength: 255,
  })
  fieldName!: string;

  @IsString()
  @MaxLength(64000)
  @ApiProperty({
    description: 'Plaintext secret value. Encrypted at rest via Vault. NEVER logged, NEVER returned, NEVER sent to the LLM.',
    example: '<plaintext-secret-redacted>',
    type: String,
    maxLength: 64000,
  })
  secretValue!: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  @ApiPropertyOptional({
    description: 'Optional human-readable label shown in the SecretRef UI.',
    example: 'Production Stripe API key',
    type: String,
    maxLength: 255,
  })
  displayName?: string;
}
