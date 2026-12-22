import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AssistMessageBlock } from './assist-message-block.dto.js';
import { AssistMessageRoleENUM } from './assist-message-role.enum.js';

export class AssistMessageDTO {
  @ApiProperty({
    description: 'Message primary key.',
    example: 'm0m0m0m0-1111-2222-3333-444444444444',
    type: String,
    format: 'uuid',
  })
  id!: string;

  @ApiProperty({
    description: 'Owning conversation id.',
    example: 'd0d0d0d0-1111-2222-3333-444444444444',
    type: String,
    format: 'uuid',
  })
  conversationId!: string;

  @ApiProperty({
    description: 'Owning organization (denormalized for query speed and authz).',
    example: 'a0a0a0a0-1111-2222-3333-444444444444',
    type: String,
    format: 'uuid',
  })
  organizationId!: string;

  @ApiProperty({
    description: 'Speaker role.',
    enum: AssistMessageRoleENUM,
    enumName: 'AssistMessageRoleENUM',
    example: AssistMessageRoleENUM.ASSISTANT,
  })
  role!: AssistMessageRoleENUM;

  @ApiProperty({
    description: 'Ordered content blocks. Each block is one of: text, tool-call, tool-result, form-prompt, form-submission, trigger-secret-delivered, error. Discriminated by `kind`.',
    type: 'array',
    items: { type: 'object', additionalProperties: true },
  })
  blocks!: AssistMessageBlock[];

  @ApiPropertyOptional({
    description: 'Provider input tokens consumed by this turn (assistant rows only).',
    example: 1234,
    type: Number,
    nullable: true,
  })
  inputTokens!: number | null;

  @ApiPropertyOptional({
    description: 'Provider output tokens produced (assistant rows only).',
    example: 256,
    type: Number,
    nullable: true,
  })
  outputTokens!: number | null;

  @ApiPropertyOptional({
    description: 'Anthropic prompt-cache creation tokens (5m write).',
    example: 0,
    type: Number,
    nullable: true,
  })
  cacheCreationTokens!: number | null;

  @ApiPropertyOptional({
    description: 'Anthropic prompt-cache read tokens (cache hit).',
    example: 800,
    type: Number,
    nullable: true,
  })
  cacheReadTokens!: number | null;

  @ApiPropertyOptional({
    description: 'Computed cost in USD as a string (decimal-safe).',
    example: '0.0123',
    type: String,
    nullable: true,
  })
  costUsd!: string | null;

  @ApiPropertyOptional({
    description: 'Provider model id used for this turn.',
    example: 'claude-opus-5-6',
    type: String,
    nullable: true,
  })
  modelId!: string | null;

  @ApiProperty({
    description: 'ISO-8601 creation timestamp.',
    example: '2026-05-09T12:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  createdAt!: string;
}
