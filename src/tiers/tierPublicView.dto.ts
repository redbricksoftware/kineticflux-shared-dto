import { ApiProperty } from '@nestjs/swagger';
import { TierKeyENUM } from '../shared/enums/tierKey.enum.js';
import { CapabilityFloorDTO } from './capabilityFloor.dto.js';
import { SlaProfileDTO } from './slaProfile.dto.js';

/**
 * The org-member-facing (FLOW_READ) view of a PUBLISHED tier-version.
 * It deliberately EXCLUDES candidates/provider identity, which is disclosure-gated
 * (opaque tier badges) — do not add provider fields here.
 */
export class TierPublicViewDTO {
  @ApiProperty({ enum: TierKeyENUM, enumName: 'TierKeyENUM' }) tierKey!: TierKeyENUM;
  @ApiProperty() version!: string;
  @ApiProperty({ type: CapabilityFloorDTO }) capabilityFloor!: CapabilityFloorDTO;
  @ApiProperty({ type: SlaProfileDTO }) slaProfile!: SlaProfileDTO;
}

export class TierPublicListDTO {
  @ApiProperty({ type: [TierPublicViewDTO] }) items!: TierPublicViewDTO[];
  @ApiProperty({ type: String, nullable: true }) nextCursor!: string | null;
}
