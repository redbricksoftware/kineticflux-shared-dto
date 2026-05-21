"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlatformHealthSnapshotDTO = void 0;
// shared-dto/src/platform/platformHealth.dto.ts
const swagger_1 = require("@nestjs/swagger");
const healthEntitySnapshot_dto_1 = require("./healthEntitySnapshot.dto");
const healthTransition_dto_1 = require("./healthTransition.dto");
class PlatformHealthSnapshotDTO {
    entities;
    recentTransitions;
}
exports.PlatformHealthSnapshotDTO = PlatformHealthSnapshotDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [healthEntitySnapshot_dto_1.HealthEntitySnapshotDTO], description: 'All entities, ordered by kind then displayName.' }),
    __metadata("design:type", Array)
], PlatformHealthSnapshotDTO.prototype, "entities", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [healthTransition_dto_1.HealthTransitionDTO], description: 'Transitions from the last 24h, newest first, capped at 200.' }),
    __metadata("design:type", Array)
], PlatformHealthSnapshotDTO.prototype, "recentTransitions", void 0);
