import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsInt, Min } from 'class-validator';

/** The minimum capability every candidate in a tier-version must meet (validated at publish). */
export class CapabilityFloorDTO {
  @ApiProperty({ description: 'Minimum guaranteed context window (tokens).' })
  @IsInt() @Min(0)
  minContextTokens!: number;

  @ApiProperty() @IsBoolean() requiresToolCalling!: boolean;
  @ApiProperty() @IsBoolean() requiresStructuredOutput!: boolean;
  @ApiProperty() @IsBoolean() requiresStreaming!: boolean;
  @ApiProperty() @IsBoolean() requiresVision!: boolean;
}
