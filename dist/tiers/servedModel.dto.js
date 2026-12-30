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
/**
 * The per-vertex served-model disclosure row for a flow run.
 * Sourced from the usage that svc keeps with the results of the steps. Only ever returned when the
 * org's model-disclosure setting is ON and the caller holds TIER_MODEL_DISCLOSE —
 * endpoints must return opaque/empty otherwise. Provider identity must never reach
 * clients through any other tier surface.
 */
export class ServedModelDTO {
    vertexId;
    tierKey;
    tierVersion;
    servedProvider;
    servedModel;
}
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], ServedModelDTO.prototype, "vertexId", void 0);
__decorate([
    ApiProperty({ enum: TierKeyENUM, enumName: 'TierKeyENUM' }),
    __metadata("design:type", String)
], ServedModelDTO.prototype, "tierKey", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], ServedModelDTO.prototype, "tierVersion", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], ServedModelDTO.prototype, "servedProvider", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], ServedModelDTO.prototype, "servedModel", void 0);
