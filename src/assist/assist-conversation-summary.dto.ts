import { ApiProperty } from '@nestjs/swagger';

/** One row in the org Assist history pane (GET /organizations/:orgId/assist/conversations). */
export class AssistConversationSummaryDTO {
  @ApiProperty({ type: String, format: 'uuid' })
  id!: string;

  @ApiProperty({ type: String, nullable: true, description: 'Null only on legacy rows created before titles existed.' })
  title!: string | null;

  @ApiProperty({ type: String, format: 'date-time' })
  updatedAt!: string;
}

export class ListOrgAssistConversationsResponseDTO {
  @ApiProperty({ type: () => [AssistConversationSummaryDTO] })
  items!: AssistConversationSummaryDTO[];

  @ApiProperty({ type: String, nullable: true, description: 'Opaque cursor for the next page; null when exhausted.' })
  nextCursor!: string | null;
}
