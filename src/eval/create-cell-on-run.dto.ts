import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { EvalProviderENUM } from '../shared/enums/eval-provider.enum';

export class CreateCellOnRunDTO {
  @ApiProperty({ enum: EvalProviderENUM })
  @IsEnum(EvalProviderENUM)
  provider!: EvalProviderENUM;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  modelId!: string;
}
