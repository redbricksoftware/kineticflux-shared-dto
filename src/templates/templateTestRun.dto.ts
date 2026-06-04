import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { GraphPayloadDTO } from './graphPayload.dto.js';
import { MaxJsonSize } from '../shared/validators/maxJsonSize.validator.js';

export class TestRunRequestDTO {
  @ApiProperty()
  @IsUUID()
  templateId!: string;

  @ApiProperty({ type: () => GraphPayloadDTO })
  @ValidateNested()
  @Type(() => GraphPayloadDTO)
  @MaxJsonSize(2 * 1024 * 1024)
  graph!: GraphPayloadDTO;
}

export class TestRunResponseDTO {
  @ApiProperty()
  runId!: string;

  @ApiProperty()
  ephemeralFlowId!: string;
}
