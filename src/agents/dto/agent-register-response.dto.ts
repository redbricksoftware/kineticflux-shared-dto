import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AgentRegisterResponseDto {
  @ApiProperty() agentId!: string;
  @ApiProperty({ description: 'Plaintext session token — shown ONCE.' })
  sessionToken!: string;
  @ApiProperty() sseUrl!: string;
  @ApiPropertyOptional({ description: 'Fingerprint of the key that the agent sent along, if it did.', type: String })
  keyFingerprint?: string;
}
