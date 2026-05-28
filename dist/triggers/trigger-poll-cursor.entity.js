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
exports.TriggerPollCursor = void 0;
const typeorm_1 = require("typeorm");
const decorators_1 = require("../shared/decorators");
let TriggerPollCursor = class TriggerPollCursor {
    // PK strategy standardized onto uuidv7 (same as FlowRun / FlowRunVertexResult)
    // so id generation does not diverge across run-family tables. Previously used
    // @PrimaryGeneratedColumn('uuid') (uuidv4). The column type stays `uuid`, so
    // existing v4 rows are untouched; only the DB-side default for new inserts
    // changes to uuidv7(). Migration owner: Lane S (ALTER COLUMN ... SET DEFAULT
    // uuidv7() on trigger_poll_cursors.id).
    id;
    triggerId;
    cursorValue;
    organizationId;
    // timestamptz to match the Agent reference shape; bare @CreateDateColumn
    // defaults to `timestamp without time zone`. Migration owner: Lane S.
    createdAt;
    updatedAt;
};
exports.TriggerPollCursor = TriggerPollCursor;
__decorate([
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], TriggerPollCursor.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], TriggerPollCursor.prototype, "triggerId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], TriggerPollCursor.prototype, "cursorValue", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], TriggerPollCursor.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], TriggerPollCursor.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], TriggerPollCursor.prototype, "updatedAt", void 0);
exports.TriggerPollCursor = TriggerPollCursor = __decorate([
    (0, typeorm_1.Entity)('trigger_poll_cursors'),
    (0, typeorm_1.Unique)(['triggerId'])
], TriggerPollCursor);
