var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { registerDecorator, ValidatorConstraint, } from 'class-validator';
let MaxJsonSizeConstraint = class MaxJsonSizeConstraint {
    validate(value, args) {
        const maxBytes = args?.constraints?.[0] ?? 0;
        if (value === undefined || value === null)
            return true;
        try {
            const serialized = JSON.stringify(value);
            if (typeof serialized !== 'string')
                return false;
            return Buffer.byteLength(serialized, 'utf8') <= maxBytes;
        }
        catch {
            return false;
        }
    }
    defaultMessage(args) {
        const property = args?.property ?? 'value';
        const max = args?.constraints?.[0] ?? 0;
        return `${property} serialized JSON exceeds ${max} bytes`;
    }
};
MaxJsonSizeConstraint = __decorate([
    ValidatorConstraint({ name: 'maxJsonSize', async: false })
], MaxJsonSizeConstraint);
export function MaxJsonSize(maxBytes, validationOptions) {
    return function (object, propertyName) {
        registerDecorator({
            name: 'maxJsonSize',
            target: object.constructor,
            propertyName,
            constraints: [maxBytes],
            options: validationOptions,
            validator: MaxJsonSizeConstraint,
        });
    };
}
