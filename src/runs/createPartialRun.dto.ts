import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreatePartialRunDTO {
  @ApiProperty({ description: 'Vertex to run; transitive upstream dependencies run too' })
  @IsString()
  @IsNotEmpty()
  targetVertexId: string;
}
