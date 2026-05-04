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
exports.Organization = void 0;
const typeorm_1 = require("typeorm");
const flowRun_enum_1 = require("../shared/enums/flowRun.enum");
const assistMode_enum_1 = require("../shared/enums/assistMode.enum");
const standardField_entity_1 = require("../shared/models/standardField.entity");
let Organization = class Organization {
    organizationId;
    name;
    slug;
    isActive;
    runsMaxConcurrent;
    runsPriorityTier;
    assistMode;
    standardFields;
};
exports.Organization = Organization;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Organization.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: false }),
    __metadata("design:type", String)
], Organization.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Index)({ unique: true }),
    (0, typeorm_1.Column)({ nullable: false }),
    __metadata("design:type", String)
], Organization.prototype, "slug", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Organization.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: false, default: 5 }),
    __metadata("design:type", Number)
], Organization.prototype, "runsMaxConcurrent", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: flowRun_enum_1.RunPriorityTierENUM, nullable: false, default: flowRun_enum_1.RunPriorityTierENUM.DEFAULT }),
    __metadata("design:type", String)
], Organization.prototype, "runsPriorityTier", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: assistMode_enum_1.AssistModeENUM, nullable: false, default: assistMode_enum_1.AssistModeENUM.PLATFORM_KEY }),
    __metadata("design:type", String)
], Organization.prototype, "assistMode", void 0);
__decorate([
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], Organization.prototype, "standardFields", void 0);
exports.Organization = Organization = __decorate([
    (0, typeorm_1.Entity)('Organizations')
], Organization);
