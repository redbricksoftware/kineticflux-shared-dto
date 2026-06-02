import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsNumberString, IsString, ValidateNested } from 'class-validator';

export class DailyUsageRollupDTO {
  @ApiProperty({ description: 'Date in YYYY-MM-DD format' })
  @IsString()
  date!: string;

  @ApiProperty({ description: 'Total cost in cents, BIGINT-safe stringified' })
  @IsNumberString({ no_symbols: true })
  totalCostCents!: string;

  @ApiProperty({ description: 'Total event count, BIGINT-safe stringified' })
  @IsNumberString({ no_symbols: true })
  eventCount!: string;
}

export class DailyUsageRollupResponseDTO {
  @ApiProperty({ type: [DailyUsageRollupDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DailyUsageRollupDTO)
  items!: DailyUsageRollupDTO[];

  @ApiProperty({ description: 'Range start, ISO-8601' })
  @IsString()
  from!: string;

  @ApiProperty({ description: 'Range end, ISO-8601' })
  @IsString()
  to!: string;
}
