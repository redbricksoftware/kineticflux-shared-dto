import { ApiProperty } from '@nestjs/swagger';

export class AgentRegisterResponseDto {
  @ApiProperty() agentId!: string;
  @ApiProperty({ description: 'Plaintext session token — shown ONCE.' })
  sessionToken!: string;
  @ApiProperty() sseUrl!: string;
}
