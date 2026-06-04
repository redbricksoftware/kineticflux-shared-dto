import { ApiProperty } from '@nestjs/swagger';

export class PlatformLookupUserDTO {
  @ApiProperty({ type: String, format: 'uuid' }) userId!: string;
  @ApiProperty() emailOrUserName!: string;
  @ApiProperty() name!: string;
  @ApiProperty({ type: String, format: 'uuid', nullable: true }) primaryOrgId!: string | null;
  @ApiProperty({ type: String, nullable: true }) primaryOrgName!: string | null;
  @ApiProperty({ description: 'Count of active role memberships in any organization.' }) orgMembershipCount!: number;
}

export class PlatformLookupUserListDTO {
  @ApiProperty({ type: [PlatformLookupUserDTO] }) items!: PlatformLookupUserDTO[];
  @ApiProperty({ type: String, nullable: true }) nextCursor!: string | null;
}

export class PlatformLookupOrgDTO {
  @ApiProperty({ type: String, format: 'uuid' }) organizationId!: string;
  @ApiProperty() name!: string;
  @ApiProperty({ type: String, nullable: true }) externalOrgId!: string | null;
}

export class PlatformLookupOrgListDTO {
  @ApiProperty({ type: [PlatformLookupOrgDTO] }) items!: PlatformLookupOrgDTO[];
  @ApiProperty({ type: String, nullable: true }) nextCursor!: string | null;
}

export class PlatformLookupUserMembershipDTO {
  @ApiProperty({ type: String, format: 'uuid' }) organizationId!: string;
  @ApiProperty() name!: string;
  @ApiProperty({ type: String, nullable: true }) externalOrgId!: string | null;
}

export class PlatformLookupUserMembershipListDTO {
  @ApiProperty({ type: [PlatformLookupUserMembershipDTO] }) items!: PlatformLookupUserMembershipDTO[];
  @ApiProperty({ type: String, nullable: true }) nextCursor!: string | null;
}
