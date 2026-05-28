export type CredentialFieldType = 'text' | 'password' | 'url' | 'pem' | 'file' | 'select' | 'number';
/**
 * A single option in a `select` field.
 */
export declare class CredentialFieldOptionDTO {
    value: string;
    label: string;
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
export declare class CredentialFieldRequiredWhenDTO {
    fieldKey: string;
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
    equals: string | string[];
}
export declare class CredentialFieldDTO {
    key: string;
    displayName: string;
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
    type: CredentialFieldType;
    required: boolean;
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
    options?: CredentialFieldOptionDTO[];
    /**
     * When set, the field is COMPLETELY HIDDEN (and excluded from the submit
     * payload) unless the named sibling field's current value matches `equals`.
     * The field also becomes required when the condition is met (regardless of the
     * static `required` flag) — callers should set `required: false` on
     * conditional fields and rely on this descriptor for runtime required-ness.
     */
    requiredWhen?: CredentialFieldRequiredWhenDTO;
}
export declare class CredentialSchemaDTO {
    vendor: string;
    testable: boolean;
    /**
     * Optional URL to a help page for credentials of this vendor. If set, the
     * credential modal renders an info icon next to the title that opens this URL
     * in a new tab. Should typically point to a kineticflux manual section, not a
     * vendor's own docs — that way we control framing for non-vendor-savvy users
     * and can update guidance without depending on third-party doc stability.
     */
    helpUrl?: string;
    fields: CredentialFieldDTO[];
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
export declare function discriminatorFieldKeys(schema: CredentialSchemaDTO): Set<string>;
