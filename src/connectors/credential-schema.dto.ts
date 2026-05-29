import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, IsBoolean, IsIn, IsOptional, IsString, ValidateIf, ValidateNested } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsStringOrStringArray } from '../shared/validators/isStringOrStringArray.validator.js';

export type CredentialFieldType = 'text' | 'password' | 'url' | 'pem' | 'file' | 'select' | 'number';

/**
 * A single option in a `select` field.
 */
export class CredentialFieldOptionDTO {
  @ApiProperty()
  @IsString()
  value!: string;

  @ApiProperty()
  @IsString()
  label!: string;
}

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
  @ApiProperty({ description: 'The key of the sibling field whose value drives visibility.' })
  @IsString()
  fieldKey!: string;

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
  @ApiProperty({ oneOf: [{ type: 'string' }, { type: 'array', items: { type: 'string' } }] })
  @IsStringOrStringArray()
  equals!: string | string[];
}

export class CredentialFieldDTO {
  @ApiProperty()
  @IsString()
  key!: string;

  @ApiProperty()
  @IsString()
  displayName!: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  info?: string;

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
  @ApiProperty({ enum: ['text', 'password', 'url', 'pem', 'file', 'select', 'number'] })
  @IsIn(['text', 'password', 'url', 'pem', 'file', 'select', 'number'])
  type!: CredentialFieldType;

  @ApiProperty()
  @IsBoolean()
  required!: boolean;

  @ApiProperty({ required: false, type: [String], description: 'Values passed directly to the HTML <input accept="..."> attribute. May include MIME types (e.g. "application/x-pem-file") and/or file extensions (e.g. ".pem", ".key").' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  accept?: string[];

  /**
   * Options for `type === 'select'` fields. Each option has a `value` (stored
   * in credsJson) and a `label` (shown in the UI).
   *
   * **Required (and must be non-empty) when `type === 'select'`** — enforced by
   * the `@ValidateIf` + `@IsArray` + `@ArrayMinSize(1)` decorators below. For
   * any other `type`, the field is omitted from validation entirely and the
   * web modal ignores it.
   */
  @ApiProperty({ required: false, type: () => [CredentialFieldOptionDTO] })
  @ValidateIf((o: CredentialFieldDTO) => o.type === 'select')
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CredentialFieldOptionDTO)
  options?: CredentialFieldOptionDTO[];

  /**
   * When set, the field is COMPLETELY HIDDEN (and excluded from the submit
   * payload) unless the named sibling field's current value matches `equals`.
   * The field also becomes required when the condition is met (regardless of the
   * static `required` flag) — callers should set `required: false` on
   * conditional fields and rely on this descriptor for runtime required-ness.
   */
  @ApiPropertyOptional({
    type: () => CredentialFieldRequiredWhenDTO,
    description: 'Conditional-visibility rule. Field is hidden AND its value excluded from submit when the condition is not met.',
  })
  @IsOptional()
  @ValidateNested()
  @Type(() => CredentialFieldRequiredWhenDTO)
  requiredWhen?: CredentialFieldRequiredWhenDTO;
}

export class CredentialSchemaDTO {
  @ApiProperty()
  @IsString()
  vendor!: string;

  @ApiProperty()
  @IsBoolean()
  testable!: boolean;

  /**
   * Optional URL to a help page for credentials of this vendor. If set, the
   * credential modal renders an info icon next to the title that opens this URL
   * in a new tab. Should typically point to a kineticflux manual section, not a
   * vendor's own docs — that way we control framing for non-vendor-savvy users
   * and can update guidance without depending on third-party doc stability.
   */
  @ApiPropertyOptional({
    description: 'Optional URL to a help page for credentials of this vendor. If set, the credential modal renders an info icon next to the title that opens this URL in a new tab.',
  })
  @IsOptional()
  @IsString()
  helpUrl?: string;

  @ApiProperty({ type: [CredentialFieldDTO] })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CredentialFieldDTO)
  fields!: CredentialFieldDTO[];
}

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
export function discriminatorFieldKeys(schema: CredentialSchemaDTO): Set<string> {
  const keys = new Set<string>();
  for (const field of schema.fields) {
    if (field.requiredWhen?.fieldKey) keys.add(field.requiredWhen.fieldKey);
  }
  return keys;
}
