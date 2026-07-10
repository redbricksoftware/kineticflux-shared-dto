import { ApiProperty } from '@nestjs/swagger';
import { TierKeyENUM } from '../shared/enums/tierKey.enum.js';
import { CapabilityFloorDTO } from './capabilityFloor.dto.js';
import { SlaProfileDTO } from './slaProfile.dto.js';
import { TierCandidateDTO } from './tierCandidate.dto.js';

export type TierRoutingStatus = 'DRAFT' | 'PUBLISHED' | 'RETIRED';

/** The routing half of a tier-version (read model). */
export class TierRoutingViewDTO {
  @ApiProperty({ enum: TierKeyENUM, enumName: 'TierKeyENUM' }) tierKey!: TierKeyENUM;
  @ApiProperty() version!: string;
  @ApiProperty() status!: TierRoutingStatus;
  @ApiProperty({ type: [TierCandidateDTO] }) candidates!: TierCandidateDTO[];
  @ApiProperty({ type: CapabilityFloorDTO }) capabilityFloor!: CapabilityFloorDTO;
  @ApiProperty({ type: SlaProfileDTO }) slaProfile!: SlaProfileDTO;
}
