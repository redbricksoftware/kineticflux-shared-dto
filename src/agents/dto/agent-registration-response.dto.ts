import { ApiProperty } from '@nestjs/swagger';

export class AgentRegistrationResponseDto {
  @ApiProperty() agentId!: string;
  @ApiProperty({ description: 'Plaintext OTT — shown ONCE.' })
  registrationToken!: string;
  @ApiProperty() registrationTokenExpiresAt!: Date;
  @ApiProperty({ description: 'Pre-formatted CLI helper string.' })
  cliCommand!: string;
}
