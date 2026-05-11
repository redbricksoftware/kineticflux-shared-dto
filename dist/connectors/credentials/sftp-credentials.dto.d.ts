export type SftpAuthMode = 'password' | 'ssh_key' | 'ssh_key_with_passphrase';
export declare const SFTP_AUTH_MODES: readonly ["password", "ssh_key", "ssh_key_with_passphrase"];
/**
 * Credentials for an SFTP ConnectorInstance. Stored encrypted in
 * ConnectorInstance.credsJson by the existing svc machinery. The auth mode
 * is a discriminator embedded in the DTO body; the catalog-level
 * ConnectorAuthTypeENUM is the umbrella value 'SFTP'.
 *
 * Spec: docs/superpowers/specs/2026-05-11-sftp-connector-design.md §3.3
 */
export declare class SftpCredentialsDTO {
    host: string;
    port?: number;
    username: string;
    hostKeyFingerprint?: string | null;
    authMode: SftpAuthMode;
    password?: string;
    privateKey?: string;
    passphrase?: string;
}
