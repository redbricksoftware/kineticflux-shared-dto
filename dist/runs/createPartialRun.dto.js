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
exports.CreatePartialRunDTO = exports.REUSE_STRATEGY_VALUES = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
exports.REUSE_STRATEGY_VALUES = ['REUSE', 'RERUN_ALL'];
class CreatePartialRunDTO {
    targetVertexId;
    reuseStrategy;
}
exports.CreatePartialRunDTO = CreatePartialRunDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Vertex to run; transitive upstream dependencies run too',
        example: 'http-request-1',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreatePartialRunDTO.prototype, "targetVertexId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        enum: exports.REUSE_STRATEGY_VALUES,
        enumName: 'ReuseStrategy',
        description: "Whether to reuse cached outputs from prior runs. 'REUSE' = honor cached outputs where vertex config hashes match; 'RERUN_ALL' (default) = re-execute every upstream",
        example: 'RERUN_ALL',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(exports.REUSE_STRATEGY_VALUES),
    __metadata("design:type", String)
], CreatePartialRunDTO.prototype, "reuseStrategy", void 0);
