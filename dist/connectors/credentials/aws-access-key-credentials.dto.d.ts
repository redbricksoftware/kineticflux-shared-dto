/**
 * Credentials for an AWS access-key ConnectorInstance (authType=AWS_ACCESS_KEY).
 *
 * Distinct from S3_ACCESS_KEY (which carries a `bucket` field) and AWS_SNS
 * (which has no `queueUrl`). This arm is used by SQS-based polling triggers
 * and other general AWS SDK consumers. The queueUrl field is the full SQS
 * queue URL as returned by the AWS Console or CreateQueue API.
 *
 * Resolved envelope:
 * `{ authType: 'AWS_ACCESS_KEY', creds: { accessKeyId, secretAccessKey, region, queueUrl } }`.
 */
export declare class AwsAccessKeyCredentialsDTO {
    accessKeyId: string;
    secretAccessKey: string;
    region: string;
    queueUrl: string;
}
