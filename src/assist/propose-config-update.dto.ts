import { ApiProperty } from '@nestjs/swagger';

export class ProposeConfigUpdateResultDTO {
  @ApiProperty({ description: 'Partial update patch — field names mapped to new values.', type: 'object', additionalProperties: true })
  patch!: Record<string, unknown>;

  @ApiProperty({ description: 'Short rationale for the proposed patch.', type: String })
  rationale!: string;
}
