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

  @ApiProperty({ required: false, type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  acceptMimeTypes?: string[];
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
