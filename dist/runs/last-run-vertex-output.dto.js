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
exports.LastRunVertexOutputDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
class LastRunVertexOutputDTO {
    outputJson;
    runId;
    runEndedAt;
}
exports.LastRunVertexOutputDTO = LastRunVertexOutputDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Outputs object from the most-recent successful run, or null.', type: Object, nullable: true }),
    __metadata("design:type", Object)
], LastRunVertexOutputDTO.prototype, "outputJson", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true, description: 'FlowRun ID, or null when no successful run exists.' }),
    __metadata("design:type", Object)
], LastRunVertexOutputDTO.prototype, "runId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true, description: 'ISO timestamp of run completion, or null.' }),
    __metadata("design:type", Object)
], LastRunVertexOutputDTO.prototype, "runEndedAt", void 0);
