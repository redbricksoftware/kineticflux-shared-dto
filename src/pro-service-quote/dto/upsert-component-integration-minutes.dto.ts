import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';

export class UpsertComponentIntegrationMinutesDTO {
  @ApiProperty() @IsInt() @Min(0)
  minutesLow!: number;

  @ApiProperty() @IsInt() @Min(0)
  minutesHigh!: number;
}

export interface ComponentIntegrationMinutesRead {
  componentName: string;
  minutesLow: number;
  minutesHigh: number;
  updatedAt: string;
}
