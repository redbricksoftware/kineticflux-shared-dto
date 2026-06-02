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
export class PlatformSearchResultDTO {
    type;
    id;
    label;
    url;
    score;
    context;
}
__decorate([
    ApiProperty({ enum: ['run', 'flow', 'trigger', 'secret_ref', 'org', 'user'] }),
    __metadata("design:type", String)
], PlatformSearchResultDTO.prototype, "type", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], PlatformSearchResultDTO.prototype, "id", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], PlatformSearchResultDTO.prototype, "label", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], PlatformSearchResultDTO.prototype, "url", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], PlatformSearchResultDTO.prototype, "score", void 0);
__decorate([
    ApiProperty({ type: Object }),
    __metadata("design:type", Object)
], PlatformSearchResultDTO.prototype, "context", void 0);
export class PlatformSearchListDTO {
    items;
    nextCursor;
    interpretedAs;
}
__decorate([
    ApiProperty({ type: [PlatformSearchResultDTO] }),
    __metadata("design:type", Array)
], PlatformSearchListDTO.prototype, "items", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], PlatformSearchListDTO.prototype, "nextCursor", void 0);
__decorate([
    ApiProperty({ enum: ['uuid-exact', 'email', 'external-org-id', 'free-text'] }),
    __metadata("design:type", String)
], PlatformSearchListDTO.prototype, "interpretedAs", void 0);
