import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class SlaProfileDTO {
  @ApiProperty() @IsInt() @Min(0) targetLatencyP50Ms!: number;
  @ApiProperty() @IsInt() @Min(0) targetLatencyP95Ms!: number;
  @ApiPropertyOptional() @IsOptional() @IsString() notes?: string;
}
