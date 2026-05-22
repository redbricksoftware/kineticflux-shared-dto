import { ApiProperty } from '@nestjs/swagger';
import { EvalProviderENUM } from '../shared/enums';

export class CatalogModelDTO {
  @ApiProperty()
  modelId!: string;

  @ApiProperty()
  label!: string;

  @ApiProperty({ required: false })
  family?: string;
}

export class CatalogProviderDTO {
  @ApiProperty({ enum: EvalProviderENUM })
  provider!: EvalProviderENUM;

  @ApiProperty()
  configured!: boolean;

  @ApiProperty({ type: [CatalogModelDTO] })
  models!: CatalogModelDTO[];
}

export class CatalogResponseDTO {
  @ApiProperty({ type: [CatalogProviderDTO] })
  providers!: CatalogProviderDTO[];
}
