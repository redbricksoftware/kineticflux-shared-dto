"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AwsAccessKeyCredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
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
class AwsAccessKeyCredentialsDTO {
    accessKeyId;
    secretAccessKey;
    region;
    queueUrl;
}
exports.AwsAccessKeyCredentialsDTO = AwsAccessKeyCredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'AWS access key ID (uppercase alphanumeric, 16-128 chars).',
        example: 'AKIAIOSFODNN7EXAMPLE',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^[A-Z0-9]{16,128}$/, { message: 'accessKeyId must be uppercase alphanumeric, 16-128 chars' }),
    __metadata("design:type", String)
], AwsAccessKeyCredentialsDTO.prototype, "accessKeyId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'AWS secret access key.',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(16, 256),
    __metadata("design:type", String)
], AwsAccessKeyCredentialsDTO.prototype, "secretAccessKey", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'AWS region (lowercase letters, numbers, hyphens; 1-64 chars).',
        example: 'us-east-1',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^[a-z0-9-]{1,64}$/, { message: 'region must be lowercase letters, numbers, and hyphens (1-64 chars)' }),
    __metadata("design:type", String)
], AwsAccessKeyCredentialsDTO.prototype, "region", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Full SQS queue URL as returned by the AWS Console or CreateQueue API.',
        example: 'https://sqs.us-east-1.amazonaws.com/123456789012/my-queue',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 1024),
    __metadata("design:type", String)
], AwsAccessKeyCredentialsDTO.prototype, "queueUrl", void 0);
