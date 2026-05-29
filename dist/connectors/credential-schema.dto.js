var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, IsBoolean, IsIn, IsOptional, IsString, ValidateIf, ValidateNested } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsStringOrStringArray } from '../shared/validators/isStringOrStringArray.validator.js';
/**
 * A single option in a `select` field.
 */
export class CredentialFieldOptionDTO {
    value;
    label;
}
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], CredentialFieldOptionDTO.prototype, "value", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], CredentialFieldOptionDTO.prototype, "label", void 0);
/**
 * Conditional-visibility / conditional-required descriptor.
 *
 * When set on a field, the field is COMPLETELY HIDDEN (and its value excluded
 * from the submit payload) unless the named sibling field's current form value
 * matches `equals`. The modal evaluates this per-render.
 *
 * `equals` may be a single string or an array of strings (any-match).
 */
export class CredentialFieldRequiredWhenDTO {
    fieldKey;
    /**
     * The value (or values) the sibling field must equal for this field to become
     * visible and required. Accepts either a single string or an array of strings;
     * field is shown when the sibling matches any value in the array. The modal
     * normalises a plain string to `[string]` before comparing, so both shapes
     * work at runtime.
     *
     * Validated by `@IsStringOrStringArray()` — `@IsString({ each: true })` alone
     * only validates the array branch and silently rejects a bare string.
     */
    equals;
}
__decorate([
    ApiProperty({ description: 'The key of the sibling field whose value drives visibility.' }),
    IsString(),
    __metadata("design:type", String)
], CredentialFieldRequiredWhenDTO.prototype, "fieldKey", void 0);
__decorate([
    ApiProperty({ oneOf: [{ type: 'string' }, { type: 'array', items: { type: 'string' } }] }),
    IsStringOrStringArray(),
    __metadata("design:type", Object)
], CredentialFieldRequiredWhenDTO.prototype, "equals", void 0);
export class CredentialFieldDTO {
    key;
    displayName;
    info;
    /**
     * The UI control type for this field.
     *
     * - `text` / `password` / `url` → plain text input with the corresponding
     *   `<input type>`.
     * - `pem` / `file` → file-upload affordance; value is the file's text content.
     * - `select` → dropdown (`<select>`). **`options` must be provided** when
     *   `type === 'select'`; the modal skips rendering if `options` is absent or
     *   empty.
     *
     * Example — SFTP discriminator schema (Task 27):
     * ```ts
     * {
     *   vendor: 'sftp',
     *   testable: true,
     *   fields: [
     *     { key: 'host', displayName: 'Host', type: 'text', required: true },
     *     { key: 'port', displayName: 'Port', type: 'number', required: false },
     *     { key: 'username', displayName: 'Username', type: 'text', required: true },
     *     { key: 'authMode', displayName: 'Auth Mode', type: 'select', required: true,
     *       options: [
     *         { value: 'password', label: 'Password' },
     *         { value: 'ssh_key', label: 'SSH Private Key' },
     *         { value: 'ssh_key_with_passphrase', label: 'SSH Private Key + Passphrase' },
     *       ],
     *     },
     *     { key: 'password', displayName: 'Password', type: 'password',
     *       required: false,
     *       requiredWhen: { fieldKey: 'authMode', equals: 'password' } },
     *     { key: 'privateKey', displayName: 'Private Key (PEM)', type: 'pem',
     *       required: false,
     *       requiredWhen: { fieldKey: 'authMode', equals: ['ssh_key', 'ssh_key_with_passphrase'] },
     *       accept: ['.pem', '.key', 'application/x-pem-file', 'text/plain'] },
     *     { key: 'passphrase', displayName: 'Passphrase', type: 'password',
     *       required: false,
     *       requiredWhen: { fieldKey: 'authMode', equals: 'ssh_key_with_passphrase' } },
     *     { key: 'hostKeyFingerprint', displayName: 'Server Host Key Fingerprint (SHA256:…)', type: 'text', required: false },
     *   ],
     * }
     * ```
     */
    type;
    required;
    accept;
    /**
     * Options for `type === 'select'` fields. Each option has a `value` (stored
     * in credsJson) and a `label` (shown in the UI).
     *
     * **Required (and must be non-empty) when `type === 'select'`** — enforced by
     * the `@ValidateIf` + `@IsArray` + `@ArrayMinSize(1)` decorators below. For
     * any other `type`, the field is omitted from validation entirely and the
     * web modal ignores it.
     */
    options;
    /**
     * When set, the field is COMPLETELY HIDDEN (and excluded from the submit
     * payload) unless the named sibling field's current value matches `equals`.
     * The field also becomes required when the condition is met (regardless of the
     * static `required` flag) — callers should set `required: false` on
     * conditional fields and rely on this descriptor for runtime required-ness.
     */
    requiredWhen;
}
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], CredentialFieldDTO.prototype, "key", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], CredentialFieldDTO.prototype, "displayName", void 0);
__decorate([
    ApiProperty({ required: false }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CredentialFieldDTO.prototype, "info", void 0);
__decorate([
    ApiProperty({ enum: ['text', 'password', 'url', 'pem', 'file', 'select', 'number'] }),
    IsIn(['text', 'password', 'url', 'pem', 'file', 'select', 'number']),
    __metadata("design:type", String)
], CredentialFieldDTO.prototype, "type", void 0);
__decorate([
    ApiProperty(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CredentialFieldDTO.prototype, "required", void 0);
__decorate([
    ApiProperty({ required: false, type: [String], description: 'Values passed directly to the HTML <input accept="..."> attribute. May include MIME types (e.g. "application/x-pem-file") and/or file extensions (e.g. ".pem", ".key").' }),
    IsOptional(),
    IsArray(),
    IsString({ each: true }),
    __metadata("design:type", Array)
], CredentialFieldDTO.prototype, "accept", void 0);
__decorate([
    ApiProperty({ required: false, type: () => [CredentialFieldOptionDTO] }),
    ValidateIf((o) => o.type === 'select'),
    IsArray(),
    ArrayMinSize(1),
    ValidateNested({ each: true }),
    Type(() => CredentialFieldOptionDTO),
    __metadata("design:type", Array)
], CredentialFieldDTO.prototype, "options", void 0);
__decorate([
    ApiPropertyOptional({
        type: () => CredentialFieldRequiredWhenDTO,
        description: 'Conditional-visibility rule. Field is hidden AND its value excluded from submit when the condition is not met.',
    }),
    IsOptional(),
    ValidateNested(),
    Type(() => CredentialFieldRequiredWhenDTO),
    __metadata("design:type", CredentialFieldRequiredWhenDTO)
], CredentialFieldDTO.prototype, "requiredWhen", void 0);
export class CredentialSchemaDTO {
    vendor;
    testable;
    /**
     * Optional URL to a help page for credentials of this vendor. If set, the
     * credential modal renders an info icon next to the title that opens this URL
     * in a new tab. Should typically point to a kineticflux manual section, not a
     * vendor's own docs — that way we control framing for non-vendor-savvy users
     * and can update guidance without depending on third-party doc stability.
     */
    helpUrl;
    fields;
}
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], CredentialSchemaDTO.prototype, "vendor", void 0);
__decorate([
    ApiProperty(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CredentialSchemaDTO.prototype, "testable", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Optional URL to a help page for credentials of this vendor. If set, the credential modal renders an info icon next to the title that opens this URL in a new tab.',
    }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CredentialSchemaDTO.prototype, "helpUrl", void 0);
__decorate([
    ApiProperty({ type: [CredentialFieldDTO] }),
    IsArray(),
    ArrayMinSize(1),
    ValidateNested({ each: true }),
    Type(() => CredentialFieldDTO),
    __metadata("design:type", Array)
], CredentialSchemaDTO.prototype, "fields", void 0);
/**
 * Collect the keys of all fields that drive other fields' visibility/required
 * behavior — i.e. the targets of `requiredWhen.fieldKey`. The
 * `credsJsonPatch` fast-path must rotate when any of these change, because
 * changing a discriminator can hide/reveal conditional fields whose
 * required-ness depends on it.
 *
 * IF a new conditional-visibility/required mechanism is added to
 * `CredentialFieldDTO` (e.g. `visibleWhen`, `enabledWhen`, `dependsOn`),
 * EXTEND this function to collect those keys too — otherwise the fast-path
 * mistakenly merges a discriminator-equivalent into metadata.
 *
 * Lives next to the DTO definition so an evolution of `CredentialFieldDTO`'s
 * conditional-shape surface area updates the helper atomically.
 */
export function discriminatorFieldKeys(schema) {
    const keys = new Set();
    for (const field of schema.fields) {
        if (field.requiredWhen?.fieldKey)
            keys.add(field.requiredWhen.fieldKey);
    }
    return keys;
}
