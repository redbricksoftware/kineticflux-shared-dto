"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoleENUM = void 0;
var RoleENUM;
(function (RoleENUM) {
    // Org-scoped (membership has organizationId)
    RoleENUM["VIEWER"] = "VIEWER";
    RoleENUM["MEMBER"] = "MEMBER";
    RoleENUM["OPERATOR"] = "OPERATOR";
    RoleENUM["ADMIN"] = "ADMIN";
    RoleENUM["OWNER"] = "OWNER";
    // Platform-scoped (membership has NULL organizationId)
    RoleENUM["PLATFORM_ADMIN"] = "PLATFORM_ADMIN";
    RoleENUM["SUPER_ADMIN"] = "SUPER_ADMIN";
})(RoleENUM || (exports.RoleENUM = RoleENUM = {}));
