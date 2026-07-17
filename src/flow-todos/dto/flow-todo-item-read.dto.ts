import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { FlowTodoKindENUM } from '../../shared/enums/flowTodoKind.enum.js';

export class FlowTodoItemRead {
  @ApiProperty({ type: String, format: 'uuid' }) flowTodoItemId!: string;
  @ApiProperty({ type: String, format: 'uuid' }) flowId!: string;
  @ApiProperty({ maxLength: 500 }) text!: string;
  @ApiProperty({ enum: FlowTodoKindENUM, enumName: 'FlowTodoKindENUM' }) kind!: FlowTodoKindENUM;
  @ApiProperty({ type: Number }) sortOrder!: number;
  @ApiPropertyOptional({ type: String, format: 'date-time', nullable: true }) completedAt!: string | null;
  @ApiPropertyOptional({ type: String, format: 'uuid', nullable: true }) completedByUserId!: string | null;
  @ApiPropertyOptional({ type: String, nullable: true, description: 'Display name of the completer; resolved by svc.' }) completedByName!: string | null;
  @ApiProperty({ type: String, format: 'uuid' }) createdByUserId!: string;
  @ApiProperty({ type: String, description: 'Display name of the author; resolved by svc.' }) createdByName!: string;
  @ApiProperty({ type: String, format: 'date-time' }) createdAt!: string;
  @ApiProperty({ type: String, format: 'date-time' }) updatedAt!: string;
}
