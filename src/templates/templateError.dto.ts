import { ApiProperty } from '@nestjs/swagger';

export class TemplateStaleResponseDTO {
  @ApiProperty({ enum: ['TEMPLATE_STALE'] })
  code!: 'TEMPLATE_STALE';

  @ApiProperty()
  currentLockVersion!: number;

  @ApiProperty()
  yourLockVersion!: number;

  @ApiProperty({ type: 'string', format: 'date-time' })
  latestUpdatedAt!: string;

  @ApiProperty({ type: String, nullable: true })
  lastUpdatedByUserId!: string | null;
}

export class ZodIssueDTO {
  @ApiProperty({ type: [String] })
  path!: string[];

  @ApiProperty()
  message!: string;

  @ApiProperty()
  code!: string;
}

export class NodeValidationFailedResponseDTO {
  @ApiProperty({ enum: ['NODE_VALIDATION_FAILED'] })
  code!: 'NODE_VALIDATION_FAILED';

  @ApiProperty()
  nodeId!: string;

  @ApiProperty({ nullable: true })
  fieldName!: string | null;

  @ApiProperty({ type: () => [ZodIssueDTO] })
  zodIssues!: ZodIssueDTO[];
}
