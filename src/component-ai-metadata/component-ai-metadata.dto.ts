import { ApiProperty } from '@nestjs/swagger';
import { ComponentAIMetadataSourceENUM } from './component-ai-metadata-source.enum.js';

export class ComponentAIMetadataRowDTO {
  @ApiProperty({
    description: 'Manifest component id (stable identifier registered by the runner).',
    example: 'slack.send-message',
    type: String,
  })
  componentId!: string;

  /** null when isOrphan === true (manifest no longer registers this componentId). */
  @ApiProperty({
    description: 'Manifest display name. Null when isOrphan === true (manifest no longer registers this componentId).',
    example: 'Send Slack Message',
    type: String,
    nullable: true,
  })
  displayName!: string | null;

  /** null when isOrphan === true. */
  @ApiProperty({
    description: 'Manifest category. Null when isOrphan === true.',
    example: 'communication',
    type: String,
    nullable: true,
  })
  category!: string | null;

  @ApiProperty({
    description: 'Effective AI summary (DB value when set, otherwise manifest, otherwise null).',
    example: 'Send a message to a Slack channel as a bot user.',
    type: String,
    nullable: true,
  })
  aiSummary!: string | null;

  @ApiProperty({
    description: 'Effective AI system-prompt notes (DB value when set, otherwise manifest, otherwise null).',
    example: 'Prefer channel IDs over names. Format messages with mrkdwn.',
    type: String,
    nullable: true,
  })
  aiSystemPromptNotes!: string | null;

  @ApiProperty({
    description: 'Where the effective `aiSummary` came from.',
    enum: ComponentAIMetadataSourceENUM,
    enumName: 'ComponentAIMetadataSourceENUM',
  })
  summarySource!: ComponentAIMetadataSourceENUM;

  @ApiProperty({
    description: 'Where the effective `aiSystemPromptNotes` came from.',
    enum: ComponentAIMetadataSourceENUM,
    enumName: 'ComponentAIMetadataSourceENUM',
  })
  notesSource!: ComponentAIMetadataSourceENUM;

  @ApiProperty({
    description: 'True when the DB row references a componentId that the runner manifest no longer registers.',
    example: false,
    type: Boolean,
  })
  isOrphan!: boolean;
}
