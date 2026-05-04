import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export type ReuseStrategy = 'REUSE' | 'RERUN_ALL';
export const REUSE_STRATEGY_VALUES: readonly ReuseStrategy[] = ['REUSE', 'RERUN_ALL'];

export class CreatePartialRunDTO {
  @ApiProperty({ description: 'Vertex to run; transitive upstream dependencies run too' })
  @IsString()
  @IsNotEmpty()
  targetVertexId: string;

  @ApiPropertyOptional({
    enum: REUSE_STRATEGY_VALUES,
    description: 'Whether to reuse cached outputs from prior runs (default: RERUN_ALL)',
  })
  @IsOptional()
  @IsIn(REUSE_STRATEGY_VALUES as readonly string[])
  reuseStrategy?: ReuseStrategy;
}
