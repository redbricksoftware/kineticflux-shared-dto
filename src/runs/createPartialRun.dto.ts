import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export type ReuseStrategy = 'REUSE' | 'RERUN_ALL';
export const REUSE_STRATEGY_VALUES: readonly ReuseStrategy[] = ['REUSE', 'RERUN_ALL'];

export class CreatePartialRunDTO {
  @ApiProperty({
    description: 'Vertex to run; transitive upstream dependencies run too',
    example: 'http-request-1',
    type: String,
  })
  @IsString()
  @IsNotEmpty()
  targetVertexId!: string;

  @ApiPropertyOptional({
    enum: REUSE_STRATEGY_VALUES,
    enumName: 'ReuseStrategy',
    description: "Whether to reuse cached outputs from prior runs. 'REUSE' = honor cached outputs where vertex config hashes match; 'RERUN_ALL' (default) = re-execute every upstream",
    example: 'RERUN_ALL',
  })
  @IsOptional()
  @IsIn(REUSE_STRATEGY_VALUES as readonly string[])
  reuseStrategy?: ReuseStrategy;
}
