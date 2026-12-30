import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsInt, Min } from 'class-validator';

/** A model's declared capabilities (from the catalog of the token service). */
export class ModelCapabilityDTO {
  @ApiProperty() @IsInt() @Min(0) maxContextTokens!: number;
  @ApiProperty() @IsBoolean() supportsToolCalling!: boolean;
  @ApiProperty() @IsBoolean() supportsStructuredOutput!: boolean;
  @ApiProperty() @IsBoolean() supportsStreaming!: boolean;
  @ApiProperty() @IsBoolean() supportsVision!: boolean;
}
