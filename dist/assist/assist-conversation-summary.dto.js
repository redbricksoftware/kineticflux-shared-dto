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
/** One row in the org Assist history pane (GET /organizations/:orgId/assist/conversations). */
export class AssistConversationSummaryDTO {
    id;
    title;
    updatedAt;
}
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], AssistConversationSummaryDTO.prototype, "id", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true, description: 'Null only on legacy rows created before titles existed.' }),
    __metadata("design:type", Object)
], AssistConversationSummaryDTO.prototype, "title", void 0);
__decorate([
    ApiProperty({ type: String, format: 'date-time' }),
    __metadata("design:type", String)
], AssistConversationSummaryDTO.prototype, "updatedAt", void 0);
export class ListOrgAssistConversationsResponseDTO {
    items;
    nextCursor;
}
__decorate([
    ApiProperty({ type: () => [AssistConversationSummaryDTO] }),
    __metadata("design:type", Array)
], ListOrgAssistConversationsResponseDTO.prototype, "items", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true, description: 'Opaque cursor for the next page; null when exhausted.' }),
    __metadata("design:type", Object)
], ListOrgAssistConversationsResponseDTO.prototype, "nextCursor", void 0);
