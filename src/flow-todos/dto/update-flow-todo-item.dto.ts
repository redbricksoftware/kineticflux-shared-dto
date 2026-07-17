import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsBoolean, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength } from 'class-validator';
import { FlowTodoKindENUM } from '../../shared/enums/flowTodoKind.enum.js';

export class UpdateFlowTodoItemDTO {
  @ApiPropertyOptional({ maxLength: 500 })
  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  text?: string;

  @ApiPropertyOptional({ enum: FlowTodoKindENUM, enumName: 'FlowTodoKindENUM' })
  @IsOptional()
  @IsEnum(FlowTodoKindENUM)
  kind?: FlowTodoKindENUM;

  @ApiPropertyOptional({ description: 'New fractional sort position (drag reorder).' })
  @IsOptional()
  @IsNumber()
  sortOrder?: number;

  @ApiPropertyOptional({ description: 'true → mark completed by the acting user; false → reopen. The API never accepts completedAt/completedByUserId directly.' })
  @IsOptional()
  @IsBoolean()
  completed?: boolean;
}
