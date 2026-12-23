import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsString, Matches, Max, Min } from 'class-validator';
import { AGENT_KEY_PATTERN, AGENT_NONCE_PATTERN, AGENT_SIGNATURE_PATTERN, type AgentProof } from '../agentSecrets.js';

const INT4_MAX = 2_147_483_647;

/** `POST /agent/runs/:flowRunId/secrets`. It names no secrets: svc works out which ones the run needs. */
export class AgentProofDto implements AgentProof {
  @ApiProperty({ description: 'The attempt of the run that the agent claimed.', type: Number, example: 1, minimum: 1 })
  @IsInt()
  @Min(1)
  @Max(INT4_MAX)
  attempt!: number;

  @ApiProperty({ description: 'Never used before. 16 bytes, base64url.', type: String, example: 'AAECAwQFBgcICQoLDA0ODw' })
  @IsString()
  @Matches(AGENT_NONCE_PATTERN)
  nonce!: string;

  @ApiProperty({ description: 'Public half of the X25519 key made for this one reply. 32 bytes, base64url.', type: String, example: 'A'.repeat(43) })
  @IsString()
  @Matches(AGENT_KEY_PATTERN)
  replyKey!: string;

  @ApiProperty({ description: 'Ed25519 signature of `agentSigningText` with the key of the agent. 64 bytes, base64url.', type: String, example: 'A'.repeat(86) })
  @IsString()
  @Matches(AGENT_SIGNATURE_PATTERN)
  signature!: string;
}

/** An encrypted reply. Opened with the one-time key, it is the JSON of an {@link AgentSecretsReply} or of the credentials of a connection. */
export class AgentSealedReplyDto {
  @ApiProperty({ description: 'The key that was made for sending this reply, base64url.', type: String })
  enc!: string;

  @ApiProperty({ description: 'The encrypted JSON, base64url.', type: String })
  ciphertext!: string;
}

export interface AgentSecretsReply {
  /** Value by secretRefId. */
  secrets: Record<string, string>;
}

/** `POST /agent/enrol`, with the session token of the agent. */
export class AgentEnrolRequestDto {
  @ApiProperty({ description: 'One-time code that an administrator made for this agent.', type: String, example: 'a'.repeat(64) })
  @IsString()
  @Matches(/^[0-9a-f]{64}$/)
  enrolmentCode!: string;

  @ApiProperty({ description: 'Public half of the Ed25519 key of the agent. 32 bytes, base64url.', type: String, example: 'A'.repeat(43) })
  @IsString()
  @Matches(AGENT_KEY_PATTERN)
  publicKey!: string;

  @ApiProperty({ description: 'Signature of `agentEnrolmentText` with that key, base64url.', type: String, example: 'A'.repeat(86) })
  @IsString()
  @Matches(AGENT_SIGNATURE_PATTERN)
  signature!: string;
}

export class AgentEnrolResponseDto {
  @ApiProperty({ description: 'Fingerprint of the key that svc has now. The agent shows its own; both must be the same.', type: String, example: 'SHA256:47DEQpj8HBSa+/TImW+5JCeuQeRkm5NMpJWZG3hSuFU' })
  keyFingerprint!: string;
}

export class AgentEnrolmentCodeResponseDto {
  @ApiProperty({ type: String, format: 'uuid' })
  agentId!: string;

  @ApiProperty({ description: 'Shown once. Valid for one use.', type: String })
  enrolmentCode!: string;

  @ApiProperty({ type: String, format: 'date-time' })
  enrolmentCodeExpiresAt!: Date;

  @ApiProperty({ description: 'What to run on the machine of the agent. Asks for the code, does not contain it.', type: String })
  cliCommand!: string;
}

/** One secret that an agent has received, for the list of what to change after a revoke. */
export class AgentDeliveredSecretDto {
  @ApiProperty({ type: String, format: 'uuid' })
  secretRefId!: string;

  @ApiPropertyOptional({ description: 'Null when the secret does not exist any more.', type: String, nullable: true })
  name!: string | null;

  @ApiProperty({ type: String, format: 'date-time' })
  firstDeliveredAt!: Date;

  @ApiProperty({ type: String, format: 'date-time' })
  lastDeliveredAt!: Date;

  @ApiProperty({ type: Number, example: 12 })
  deliveries!: number;

  @ApiPropertyOptional({ description: 'The run of the last delivery.', type: String, format: 'uuid', nullable: true })
  lastFlowRunId!: string | null;
}
