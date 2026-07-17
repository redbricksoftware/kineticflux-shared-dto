import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEnum, IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { FlowTodoKindENUM } from '../../shared/enums/flowTodoKind.enum.js';

export class CreateFlowTodoItemDTO {
  @ApiProperty({ maxLength: 500, description: 'Single-line item text.' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  text!: string;

  @ApiProperty({ enum: FlowTodoKindENUM, enumName: 'FlowTodoKindENUM' })
  @IsEnum(FlowTodoKindENUM)
  kind!: FlowTodoKindENUM;
}
