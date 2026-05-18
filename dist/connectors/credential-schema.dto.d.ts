export type CredentialFieldType = 'text' | 'password' | 'url' | 'pem' | 'file' | 'select';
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
     * field is shown when the sibling matches any value in the array.
     *
     * NOTE: class-validator cannot easily enforce "string OR string[]" in a
     * single decorator. We accept the array form here — the modal normalises a
     * plain string to `[string]` before comparing, so both shapes work at runtime.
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
     *     { key: 'port', displayName: 'Port', type: 'text', required: false },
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
     * Required when `type === 'select'`; the web modal skips rendering if this
     * array is absent or empty (no-op rather than a hard error at the DTO level,
     * because class-validator does not support `@ValidateIf`-style conditional
     * required without a custom validator).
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
    fields: CredentialFieldDTO[];
}
