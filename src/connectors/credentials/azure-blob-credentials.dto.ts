import { IsString, Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Credentials for an Azure Blob Storage ConnectorInstance (authType=AZURE_BLOB_KEY).
 * `accountName` is non-sensitive (visible in URLs); `accountKey` is the shared
 * key from the Storage Account → Access Keys blade. svc stores accountName in
 * metadata and accountKey in Vault — see splitCredsJson(AZURE_BLOB_KEY).
 *
 * Spec: docs/superpowers/specs/2026-05-16-connectors-settings-redesign.md §5 Phase 6.
 */
export class AzureBlobCredentialsDTO {
  @ApiProperty({
    description: 'Azure Storage Account name (3-24 lowercase alphanumeric).',
    example: 'mykineticfluxstorage',
  })
  @IsString()
  @Length(3, 24)
  @Matches(/^[a-z0-9]{3,24}$/, {
    message: 'accountName must be 3-24 lowercase alphanumeric characters (Azure storage account naming rules)',
  })
  accountName!: string;

  @ApiProperty({
    description: 'Azure Storage Account shared key (base64). Find under Storage Account → Access Keys.',
    example: 'EXAMPLE_BASE64_KEY_88_CHARS_LONG=',
  })
  @IsString()
  @Length(1, 1024)
  accountKey!: string;
}
