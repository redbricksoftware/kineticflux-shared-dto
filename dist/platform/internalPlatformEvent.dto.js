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
import { IsISO8601, IsObject, IsOptional, IsString, IsUUID, Matches, MaxLength } from 'class-validator';
import { MaxJsonSize } from '../shared/validators/maxJsonSize.validator.js';
// shared-dto-08-F2: The old regex /^[a-z][a-z_]*(?:\.[a-z][a-z_]*){1,2}$/ rejected
// camelCase segments, but the real KFEventEmitterV2 event names are camelCase:
// flow.hardDeleted, connectorInstance.created, run.timedOut, user.platformRole.granted,
// platform.externalOrgId.updated, etc. Updated to allow [A-Za-z0-9_] within segments
// (lowercase leading char per convention) so svc's actual emitted names all pass.
const EVENT_NAME_REGEX = /^[a-z][A-Za-z0-9_]*(?:\.[a-z][A-Za-z0-9_]*){1,2}$/;
export class InternalPlatformEventPostBodyDTO {
    eventName;
    organizationId;
    actorUserId;
    payload;
    occurredAt;
}
__decorate([
    ApiProperty({
        description: 'Dotted event name. Must be prefixed with the source service namespace (e.g., "token.budget.exceeded", "eval.run.completed").',
        example: 'token.budget.exceeded',
    }),
    IsString(),
    Matches(EVENT_NAME_REGEX, { message: 'eventName must match <feature>.<action> or <feature>.<subject>.<action>' }),
    MaxLength(128),
    __metadata("design:type", String)
], InternalPlatformEventPostBodyDTO.prototype, "eventName", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid', nullable: true, required: false }),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", Object)
], InternalPlatformEventPostBodyDTO.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid', nullable: true, required: false }),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", Object)
], InternalPlatformEventPostBodyDTO.prototype, "actorUserId", void 0);
__decorate([
    ApiProperty({ type: Object, description: 'Pre-redaction payload, ≤ 64 KB serialized.' }),
    IsObject(),
    MaxJsonSize(64 * 1024),
    __metadata("design:type", Object)
], InternalPlatformEventPostBodyDTO.prototype, "payload", void 0);
__decorate([
    ApiProperty({ type: String, format: 'date-time', description: 'When the event occurred. Must be within ±5min of svc clock.' }),
    IsISO8601(),
    __metadata("design:type", String)
], InternalPlatformEventPostBodyDTO.prototype, "occurredAt", void 0);
