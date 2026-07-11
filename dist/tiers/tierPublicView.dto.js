var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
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
    tierKey;
    version;
    /**
     * Server-computed EXISTENTIAL aggregate across the tier-version's published candidates:
     * each supportsX flag is true iff at least one candidate supports X, and maxContextTokens
     * is the max across candidates. Matches the publish-gate and runtime resolveTier semantics.
     * Provider identity is still deliberately excluded.
     */
    servableCapabilities;
    slaProfile;
}
__decorate([
    ApiProperty({ enum: TierKeyENUM, enumName: 'TierKeyENUM' }),
    __metadata("design:type", String)
], TierPublicViewDTO.prototype, "tierKey", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], TierPublicViewDTO.prototype, "version", void 0);
__decorate([
    ApiProperty({ type: ModelCapabilityDTO }),
    __metadata("design:type", ModelCapabilityDTO)
], TierPublicViewDTO.prototype, "servableCapabilities", void 0);
__decorate([
    ApiProperty({ type: SlaProfileDTO }),
    __metadata("design:type", SlaProfileDTO)
], TierPublicViewDTO.prototype, "slaProfile", void 0);
export class TierPublicListDTO {
    items;
    nextCursor;
}
__decorate([
    ApiProperty({ type: [TierPublicViewDTO] }),
    __metadata("design:type", Array)
], TierPublicListDTO.prototype, "items", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], TierPublicListDTO.prototype, "nextCursor", void 0);
