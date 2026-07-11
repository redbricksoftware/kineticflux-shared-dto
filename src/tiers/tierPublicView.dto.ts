import { ApiProperty } from '@nestjs/swagger';
import { TierKeyENUM } from '../shared/enums/tierKey.enum.js';
import { ModelCapabilityDTO } from './modelCapability.dto.js';
import { SlaProfileDTO } from './slaProfile.dto.js';

/**
 * The org-member-facing (FLOW_READ) view of a PUBLISHED tier-version.
 * It deliberately EXCLUDES candidates/provider identity, which is disclosure-gated
 * (opaque tier badges) — do not add provider fields here.
 */
export class TierPublicViewDTO {
  @ApiProperty({ enum: TierKeyENUM, enumName: 'TierKeyENUM' }) tierKey!: TierKeyENUM;
  @ApiProperty() version!: string;

  /**
   * Server-computed EXISTENTIAL aggregate across the tier-version's published candidates:
   * each supportsX flag is true iff at least one candidate supports X, and maxContextTokens
   * is the max across candidates. Matches the publish-gate and runtime resolveTier semantics.
   * Provider identity is still deliberately excluded.
   */
  @ApiProperty({ type: ModelCapabilityDTO }) servableCapabilities!: ModelCapabilityDTO;

  @ApiProperty({ type: SlaProfileDTO }) slaProfile!: SlaProfileDTO;
}

export class TierPublicListDTO {
  @ApiProperty({ type: [TierPublicViewDTO] }) items!: TierPublicViewDTO[];
  @ApiProperty({ type: String, nullable: true }) nextCursor!: string | null;
}
