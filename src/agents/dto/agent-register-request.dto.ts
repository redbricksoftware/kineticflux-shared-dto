import { IsString, IsUUID, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AgentRegisterRequestDto {
  @IsUUID()
  @ApiProperty()
  agentId!: string;

  @IsString()
  @MinLength(64)
  @MaxLength(64)
  @ApiProperty()
  registrationToken!: string;
}
