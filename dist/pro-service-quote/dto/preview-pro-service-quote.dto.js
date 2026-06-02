var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
export class ComponentBreakdownItem {
    type;
    minutesLow;
    minutesHigh;
}
__decorate([
    ApiProperty({ description: 'Component type identifier.', type: String }),
    __metadata("design:type", String)
], ComponentBreakdownItem.prototype, "type", void 0);
__decorate([
    ApiProperty({ description: 'Low end of the estimated implementation minutes for this component.', type: Number }),
    __metadata("design:type", Number)
], ComponentBreakdownItem.prototype, "minutesLow", void 0);
__decorate([
    ApiProperty({ description: 'High end of the estimated implementation minutes for this component.', type: Number }),
    __metadata("design:type", Number)
], ComponentBreakdownItem.prototype, "minutesHigh", void 0);
export class PreviewProServiceQuoteDTO {
    minutesLow;
    minutesHigh;
    rateLowPerHour;
    rateHighPerHour;
    costLow;
    costHigh;
    headlineSummary;
    narrative;
    conversationSummary;
    componentBreakdown;
}
__decorate([
    ApiProperty({ description: 'Low end of total estimated implementation minutes.', type: Number }),
    __metadata("design:type", Number)
], PreviewProServiceQuoteDTO.prototype, "minutesLow", void 0);
__decorate([
    ApiProperty({ description: 'High end of total estimated implementation minutes.', type: Number }),
    __metadata("design:type", Number)
], PreviewProServiceQuoteDTO.prototype, "minutesHigh", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Low hourly rate in string-currency form; null when unavailable.', type: String, nullable: true }),
    __metadata("design:type", Object)
], PreviewProServiceQuoteDTO.prototype, "rateLowPerHour", void 0);
__decorate([
    ApiPropertyOptional({ description: 'High hourly rate in string-currency form; null when unavailable.', type: String, nullable: true }),
    __metadata("design:type", Object)
], PreviewProServiceQuoteDTO.prototype, "rateHighPerHour", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Low cost estimate in string-currency form; null when unavailable.', type: String, nullable: true }),
    __metadata("design:type", Object)
], PreviewProServiceQuoteDTO.prototype, "costLow", void 0);
__decorate([
    ApiPropertyOptional({ description: 'High cost estimate in string-currency form; null when unavailable.', type: String, nullable: true }),
    __metadata("design:type", Object)
], PreviewProServiceQuoteDTO.prototype, "costHigh", void 0);
__decorate([
    ApiProperty({ description: 'One-line headline summary of the quote.', type: String }),
    __metadata("design:type", String)
], PreviewProServiceQuoteDTO.prototype, "headlineSummary", void 0);
__decorate([
    ApiProperty({ description: 'Longer narrative description of the quote.', type: String }),
    __metadata("design:type", String)
], PreviewProServiceQuoteDTO.prototype, "narrative", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Summary of the conversation that produced this quote; null when unavailable.', type: String, nullable: true }),
    __metadata("design:type", Object)
], PreviewProServiceQuoteDTO.prototype, "conversationSummary", void 0);
__decorate([
    ApiProperty({ description: 'Per-component breakdown of estimated implementation minutes.', type: [ComponentBreakdownItem] }),
    __metadata("design:type", Array)
], PreviewProServiceQuoteDTO.prototype, "componentBreakdown", void 0);
