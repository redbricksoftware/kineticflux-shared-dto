import { ApiProperty } from '@nestjs/swagger';

export type PlatformSearchType = 'run' | 'flow' | 'trigger' | 'secret_ref' | 'org' | 'user';
export type PlatformSearchInterpretation = 'uuid-exact' | 'email' | 'external-org-id' | 'free-text';

export class PlatformSearchResultDTO {
  @ApiProperty({ enum: ['run', 'flow', 'trigger', 'secret_ref', 'org', 'user'] }) type!: PlatformSearchType;
  @ApiProperty() id!: string;
  @ApiProperty() label!: string;
  @ApiProperty() url!: string;
  @ApiProperty() score!: number;
  @ApiProperty({ type: Object }) context!: Record<string, unknown>;
}

export class PlatformSearchListDTO {
  @ApiProperty({ type: [PlatformSearchResultDTO] }) items!: PlatformSearchResultDTO[];
  @ApiProperty({ type: String, nullable: true }) nextCursor!: string | null;
  @ApiProperty({ enum: ['uuid-exact', 'email', 'external-org-id', 'free-text'] }) interpretedAs!: PlatformSearchInterpretation;
}
