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
import { CapabilityFloorDTO } from './capabilityFloor.dto.js';
import { SlaProfileDTO } from './slaProfile.dto.js';
import { TierCandidateDTO } from './tierCandidate.dto.js';
/** The routing half of a tier-version (read model). */
export class TierRoutingViewDTO {
    tierKey;
    version;
    status;
    candidates;
    capabilityFloor;
    slaProfile;
}
__decorate([
    ApiProperty({ enum: TierKeyENUM, enumName: 'TierKeyENUM' }),
    __metadata("design:type", String)
], TierRoutingViewDTO.prototype, "tierKey", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], TierRoutingViewDTO.prototype, "version", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], TierRoutingViewDTO.prototype, "status", void 0);
__decorate([
    ApiProperty({ type: [TierCandidateDTO] }),
    __metadata("design:type", Array)
], TierRoutingViewDTO.prototype, "candidates", void 0);
__decorate([
    ApiProperty({ type: CapabilityFloorDTO }),
    __metadata("design:type", CapabilityFloorDTO)
], TierRoutingViewDTO.prototype, "capabilityFloor", void 0);
__decorate([
    ApiProperty({ type: SlaProfileDTO }),
    __metadata("design:type", SlaProfileDTO)
], TierRoutingViewDTO.prototype, "slaProfile", void 0);
