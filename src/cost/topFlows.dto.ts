import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsInt, IsNumberString, IsOptional, IsString, IsUUID, Min, ValidateNested } from 'class-validator';

export class TopFlowItemDTO {
  @ApiProperty({ description: 'Flow UUID' })
  @IsUUID()
  flowId!: string;

  @ApiProperty({ description: 'Flow name, or null if flow has been deleted', nullable: true, type: String })
  @IsOptional()
  @IsString()
  flowName!: string | null;

  @ApiProperty({ description: 'Total cost in cents, BIGINT-safe stringified' })
  @IsNumberString({ no_symbols: true })
  totalCostCents!: string;

  @ApiProperty({ description: 'Total run count, BIGINT-safe stringified' })
  @IsNumberString({ no_symbols: true })
  runCount!: string;
}

export class TopFlowsResponseDTO {
  @ApiProperty({ type: [TopFlowItemDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TopFlowItemDTO)
  items!: TopFlowItemDTO[];

  @ApiProperty({ description: 'Range start, ISO-8601' })
  @IsString()
  from!: string;

  @ApiProperty({ description: 'Range end, ISO-8601' })
  @IsString()
  to!: string;

  @ApiProperty({ description: 'Maximum number of top flows returned', minimum: 1 })
  @IsInt()
  @Min(1)
  limit!: number;
}
