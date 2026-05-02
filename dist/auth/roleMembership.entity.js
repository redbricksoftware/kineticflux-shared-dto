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
exports.RoleMembership = void 0;
const typeorm_1 = require("typeorm");
const standardField_entity_1 = require("../shared/models/standardField.entity");
const organization_entity_1 = require("./organization.entity");
const role_entity_1 = require("./role.entity");
const user_entity_1 = require("./user.entity");
let RoleMembership = class RoleMembership {
    roleMembershipId;
    role;
    roleId;
    user;
    userId;
    organization;
    organizationId;
    isActive;
    deactivatedAt;
    standardFields;
};
exports.RoleMembership = RoleMembership;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], RoleMembership.prototype, "roleMembershipId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => role_entity_1.Role, (role) => role.roleMemberships, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'roleId', referencedColumnName: 'roleId' }),
    __metadata("design:type", Object)
], RoleMembership.prototype, "role", void 0);
__decorate([
    (0, typeorm_1.RelationId)((membership) => membership.role),
    __metadata("design:type", String)
], RoleMembership.prototype, "roleId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, (entity) => entity.roleMemberships, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'userId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], RoleMembership.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.RelationId)((thisEntity) => thisEntity.user),
    __metadata("design:type", String)
], RoleMembership.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], RoleMembership.prototype, "organization", void 0);
__decorate([
    (0, typeorm_1.RelationId)((thisEntity) => thisEntity.organization),
    __metadata("design:type", String)
], RoleMembership.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], RoleMembership.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], RoleMembership.prototype, "deactivatedAt", void 0);
__decorate([
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], RoleMembership.prototype, "standardFields", void 0);
exports.RoleMembership = RoleMembership = __decorate([
    (0, typeorm_1.Entity)('RoleMemberships'),
    (0, typeorm_1.Index)(['userId', 'organizationId'])
], RoleMembership);
