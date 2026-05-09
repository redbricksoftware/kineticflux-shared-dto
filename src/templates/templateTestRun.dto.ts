import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { GraphPayloadDTO } from './graphPayload.dto';

export class TestRunRequestDTO {
  @ApiProperty()
  @IsUUID()
  templateId: string;

  @ApiProperty({ type: () => GraphPayloadDTO })
  @ValidateNested()
  @Type(() => GraphPayloadDTO)
  graph: GraphPayloadDTO;
}

export class TestRunResponseDTO {
  @ApiProperty()
  runId: string;

  @ApiProperty()
  ephemeralFlowId: string;
}
