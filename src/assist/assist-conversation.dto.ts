import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsUUID } from 'class-validator';
import { AssistConversationKindENUM } from '../shared/enums/assistConversationKind.enum.js';
import { AssistMessageDTO } from './assist-message.dto.js';

export class AssistConversationDTO {
  @ApiProperty({
    description: 'Conversation primary key.',
    example: 'd0d0d0d0-1111-2222-3333-444444444444',
    type: String,
    format: 'uuid',
  })
  id!: string;

  @ApiProperty({
    description: 'Owning organization.',
    example: 'a0a0a0a0-1111-2222-3333-444444444444',
    type: String,
    format: 'uuid',
  })
  organizationId!: string;

  @ApiProperty({ enum: AssistConversationKindENUM })
  @IsEnum(AssistConversationKindENUM)
  kind!: AssistConversationKindENUM;

  @ApiProperty({
    description: 'List label. Fallback (truncated first user message) is set at creation for ORG conversations; an LLM-generated title overwrites it. Null on legacy/FLOW rows.',
    type: String,
    nullable: true,
  })
  title!: string | null;

  @ApiProperty({ type: String, format: 'uuid', nullable: true })
  @IsOptional()
  @IsUUID()
  flowId!: string | null;

  @ApiProperty({ type: String, format: 'uuid', nullable: true })
  @IsOptional()
  @IsUUID()
  ownerUserId!: string | null;

  @ApiProperty({
    description: 'User who created the conversation (one active conversation per (flow, user)).',
    example: 'c1c1c1c1-2222-3333-4444-555555555555',
    type: String,
    format: 'uuid',
  })
  createdByUserId!: string;

  @ApiProperty({
    description: 'True after the proactive greeting has been emitted at least once.',
    example: false,
    type: Boolean,
  })
  greeted!: boolean;

  @ApiProperty({
    description: 'True when the conversation was archived via reset; archived conversations are not returned by GET conversation.',
    example: false,
    type: Boolean,
  })
  archived!: boolean;

  @ApiProperty({
    description: 'ISO-8601 creation timestamp.',
    example: '2026-05-09T12:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  createdAt!: string;

  @ApiProperty({
    description: 'ISO-8601 last-update timestamp.',
    example: '2026-05-09T12:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  updatedAt!: string;

  @ApiProperty({
    description: 'Ordered (createdAt asc) messages on this conversation.',
    type: () => [AssistMessageDTO],
  })
  messages!: AssistMessageDTO[];
}
