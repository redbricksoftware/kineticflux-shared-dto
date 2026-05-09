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
exports.ComponentAIMetadataRowDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const component_ai_metadata_source_enum_1 = require("./component-ai-metadata-source.enum");
class ComponentAIMetadataRowDTO {
    componentId;
    /** null when isOrphan === true (manifest no longer registers this componentId). */
    displayName;
    /** null when isOrphan === true. */
    category;
    aiSummary;
    aiSystemPromptNotes;
    summarySource;
    notesSource;
    isOrphan;
}
exports.ComponentAIMetadataRowDTO = ComponentAIMetadataRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Manifest component id (stable identifier registered by the runner).',
        example: 'slack.send-message',
        type: String,
    }),
    __metadata("design:type", String)
], ComponentAIMetadataRowDTO.prototype, "componentId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Manifest display name. Null when isOrphan === true (manifest no longer registers this componentId).',
        example: 'Send Slack Message',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], ComponentAIMetadataRowDTO.prototype, "displayName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Manifest category. Null when isOrphan === true.',
        example: 'communication',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], ComponentAIMetadataRowDTO.prototype, "category", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Effective AI summary (DB value when set, otherwise manifest, otherwise null).',
        example: 'Send a message to a Slack channel as a bot user.',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], ComponentAIMetadataRowDTO.prototype, "aiSummary", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Effective AI system-prompt notes (DB value when set, otherwise manifest, otherwise null).',
        example: 'Prefer channel IDs over names. Format messages with mrkdwn.',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], ComponentAIMetadataRowDTO.prototype, "aiSystemPromptNotes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Where the effective `aiSummary` came from.',
        enum: component_ai_metadata_source_enum_1.ComponentAIMetadataSourceENUM,
        enumName: 'ComponentAIMetadataSourceENUM',
    }),
    __metadata("design:type", String)
], ComponentAIMetadataRowDTO.prototype, "summarySource", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Where the effective `aiSystemPromptNotes` came from.',
        enum: component_ai_metadata_source_enum_1.ComponentAIMetadataSourceENUM,
        enumName: 'ComponentAIMetadataSourceENUM',
    }),
    __metadata("design:type", String)
], ComponentAIMetadataRowDTO.prototype, "notesSource", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'True when the DB row references a componentId that the runner manifest no longer registers.',
        example: false,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], ComponentAIMetadataRowDTO.prototype, "isOrphan", void 0);
