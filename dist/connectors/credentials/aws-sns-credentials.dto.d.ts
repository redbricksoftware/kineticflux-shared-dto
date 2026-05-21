/**
 * Credentials for an AWS SNS ConnectorInstance.
 *
 * Three fields: access key ID (public, starts with `AKIA`), secret access
 * key (Vault), and region (e.g. `us-east-1`). The runner's sms-send AWS SNS
 * client signs each Publish request with SigV4 using the resolved pair.
 *
 * Resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'AWS_SNS', creds: { accessKeyId, secretAccessKey, region } }.
 *
 * Why a vendor-specific DTO instead of reusing S3CredentialsDTO: S3's
 * resolved shape requires `bucket`, which has no meaning for SNS. Treating
 * SNS as its own envelope keeps `bucket` non-optional everywhere it's
 * needed and avoids leaking S3 vocabulary into messaging code paths.
 *
 * Spec: meta/docs/superpowers/specs/2026-05-19-standalone-component-credential-ux-design.md
 */
export declare class AwsSnsCredentialsDTO {
    accessKeyId: string;
    secretAccessKey: string;
    region: string;
}
