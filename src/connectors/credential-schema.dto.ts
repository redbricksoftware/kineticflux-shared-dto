import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, IsBoolean, IsIn, IsOptional, IsString, ValidateNested } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export type CredentialFieldType = 'text' | 'password' | 'url' | 'pem' | 'file';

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

  @ApiProperty({ enum: ['text', 'password', 'url', 'pem', 'file'] })
  @IsIn(['text', 'password', 'url', 'pem', 'file'])
  type!: CredentialFieldType;

  @ApiProperty()
  @IsBoolean()
  required!: boolean;

  @ApiProperty({ required: false, type: [String], description: 'Values passed directly to the HTML <input accept="..."> attribute. May include MIME types (e.g. "application/x-pem-file") and/or file extensions (e.g. ".pem", ".key").' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  accept?: string[];
}

export class CredentialSchemaDTO {
  @ApiProperty()
  @IsString()
  vendor!: string;

  @ApiProperty()
  @IsBoolean()
  testable!: boolean;

  @ApiProperty({ type: [CredentialFieldDTO] })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CredentialFieldDTO)
  fields!: CredentialFieldDTO[];
}
