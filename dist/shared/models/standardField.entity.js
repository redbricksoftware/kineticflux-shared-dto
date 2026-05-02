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
exports.StandardFields = void 0;
const typeorm_1 = require("typeorm");
const auth_1 = require("../../auth");
class StandardFields {
    deletedDate;
    createdDate;
    updatedDate;
    modifiedByUser;
}
exports.StandardFields = StandardFields;
__decorate([
    (0, typeorm_1.DeleteDateColumn)(),
    __metadata("design:type", Date)
], StandardFields.prototype, "deletedDate", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'createdDate' }),
    __metadata("design:type", Date)
], StandardFields.prototype, "createdDate", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updatedDate' }),
    __metadata("design:type", Date)
], StandardFields.prototype, "updatedDate", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => auth_1.User, (entity) => entity.userId),
    (0, typeorm_1.JoinColumn)({ name: 'modifiedByUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], StandardFields.prototype, "modifiedByUser", void 0);
