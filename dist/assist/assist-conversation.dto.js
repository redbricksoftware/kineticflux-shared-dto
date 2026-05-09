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
exports.AssistConversationDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const assist_message_dto_1 = require("./assist-message.dto");
class AssistConversationDTO {
    id;
    organizationId;
    flowId;
    createdByUserId;
    greeted;
    archived;
    createdAt;
    updatedAt;
    messages;
}
exports.AssistConversationDTO = AssistConversationDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Conversation primary key.',
        example: 'd0d0d0d0-1111-2222-3333-444444444444',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], AssistConversationDTO.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Owning organization.',
        example: 'a0a0a0a0-1111-2222-3333-444444444444',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], AssistConversationDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Flow this conversation is bound to.',
        example: 'f0f0f0f0-1111-2222-3333-444444444444',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], AssistConversationDTO.prototype, "flowId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User who created the conversation (one active conversation per (flow, user)).',
        example: 'c1c1c1c1-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], AssistConversationDTO.prototype, "createdByUserId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'True after the proactive greeting has been emitted at least once.',
        example: false,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], AssistConversationDTO.prototype, "greeted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'True when the conversation was archived via reset; archived conversations are not returned by GET conversation.',
        example: false,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], AssistConversationDTO.prototype, "archived", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ISO-8601 creation timestamp.',
        example: '2026-05-09T12:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", String)
], AssistConversationDTO.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ISO-8601 last-update timestamp.',
        example: '2026-05-09T12:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", String)
], AssistConversationDTO.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Ordered (createdAt asc) messages on this conversation.',
        type: () => [assist_message_dto_1.AssistMessageDTO],
    }),
    __metadata("design:type", Array)
], AssistConversationDTO.prototype, "messages", void 0);
