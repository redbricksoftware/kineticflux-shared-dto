"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IsStringOrStringArray = IsStringOrStringArray;
const class_validator_1 = require("class-validator");
/**
 * Validates that a value is EITHER a single string OR an array whose every
 * element is a string. `@IsString({ each: true })` only validates the array
 * branch and silently rejects a bare string; this constraint covers both
 * shapes (used by `CredentialFieldRequiredWhenDTO.equals`).
 */
let IsStringOrStringArrayConstraint = class IsStringOrStringArrayConstraint {
    validate(value) {
        if (typeof value === 'string')
            return true;
        if (Array.isArray(value))
            return value.every((v) => typeof v === 'string');
        return false;
    }
    defaultMessage(args) {
        const property = args?.property ?? 'value';
        return `${property} must be a string or an array of strings`;
    }
};
IsStringOrStringArrayConstraint = __decorate([
    (0, class_validator_1.ValidatorConstraint)({ name: 'isStringOrStringArray', async: false })
], IsStringOrStringArrayConstraint);
function IsStringOrStringArray(validationOptions) {
    return function (object, propertyName) {
        (0, class_validator_1.registerDecorator)({
            name: 'isStringOrStringArray',
            target: object.constructor,
            propertyName,
            constraints: [],
            options: validationOptions,
            validator: IsStringOrStringArrayConstraint,
        });
    };
}
