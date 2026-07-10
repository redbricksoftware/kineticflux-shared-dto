import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';
import { TierKeyENUM } from '../shared/enums/tierKey.enum.js';
import { ModelCapabilityDTO } from './modelCapability.dto.js';

/** Runner→svc request needs used for the request-need gate (no credentials on the wire). */
export class ResolveTierRequestDTO {
  @ApiProperty({ enum: TierKeyENUM, enumName: 'TierKeyENUM' }) @IsEnum(TierKeyENUM) tierKey!: TierKeyENUM;
  @ApiPropertyOptional({ description: 'Version pin; omit for latest PUBLISHED.' }) @IsOptional() @IsString() @MaxLength(16) versionPin?: string;
  @ApiProperty() @IsBoolean() needsTools!: boolean;
  @ApiProperty() @IsBoolean() needsVision!: boolean;
  @ApiProperty() @IsBoolean() needsStructuredOutput!: boolean;
  @ApiProperty({ description: 'Conservative estimated prompt tokens.' }) @IsInt() @Min(0) estimatedPromptTokens!: number;
}

/** One resolved candidate handed to the worker: capabilities + JIT KF credential. */
export class ResolvedCandidateDTO {
  @ApiProperty() provider!: string;
  @ApiProperty() modelSlug!: string;
  @ApiProperty() config!: Record<string, unknown>;
  @ApiProperty({ type: ModelCapabilityDTO }) capabilities!: ModelCapabilityDTO;
  /** Discriminated LLM credential (api_key | aws). Redacted everywhere but the worker call boundary. */
  @ApiProperty() credential!: Record<string, unknown>;
}

export class ResolveTierResponseDTO {
  @ApiProperty({ enum: TierKeyENUM, enumName: 'TierKeyENUM' }) tierKey!: TierKeyENUM;
  @ApiProperty() tierVersion!: string;
  @ApiProperty({ type: [ResolvedCandidateDTO] }) candidates!: ResolvedCandidateDTO[];
}
