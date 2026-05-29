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
import { IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';
export class CreateProServiceQuoteDTO {
    minutesLow;
    minutesHigh;
    headlineSummary;
    narrative;
    conversationSummary;
    orgNotes;
}
__decorate([
    ApiProperty(),
    IsInt(),
    Min(0),
    __metadata("design:type", Number)
], CreateProServiceQuoteDTO.prototype, "minutesLow", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    Min(0),
    __metadata("design:type", Number)
], CreateProServiceQuoteDTO.prototype, "minutesHigh", void 0);
__decorate([
    ApiProperty({ maxLength: 240 }),
    IsString(),
    MaxLength(240),
    __metadata("design:type", String)
], CreateProServiceQuoteDTO.prototype, "headlineSummary", void 0);
__decorate([
    ApiProperty({ maxLength: 10000 }),
    IsString(),
    MaxLength(10000),
    __metadata("design:type", String)
], CreateProServiceQuoteDTO.prototype, "narrative", void 0);
__decorate([
    ApiProperty({ required: false, maxLength: 10000 }),
    IsOptional(),
    IsString(),
    MaxLength(10000),
    __metadata("design:type", String)
], CreateProServiceQuoteDTO.prototype, "conversationSummary", void 0);
__decorate([
    ApiProperty({ required: false, maxLength: 10000 }),
    IsOptional(),
    IsString(),
    MaxLength(10000),
    __metadata("design:type", String)
], CreateProServiceQuoteDTO.prototype, "orgNotes", void 0);
