import { Column, Entity, Index, PrimaryColumn } from 'typeorm';

/**
 * One request of an on-prem agent that svc has accepted. Makes a nonce usable
 * once, and counts the deliveries of an attempt. No names and no values; which
 * secrets were sent is in `secret_access_logs`.
 */
@Entity('agent_secret_deliveries')
@Index('IDX_agent_secret_deliveries_agent_created', ['agentId', 'createdAt'])
export class AgentSecretDelivery {
  @PrimaryColumn({ type: 'uuid' })
  flowRunId!: string;

  @PrimaryColumn({ type: 'text' })
  nonce!: string;

  @Column({ type: 'int' })
  attempt!: number;

  @Column({ type: 'uuid' })
  agentId!: string;

  @Column({ type: 'uuid' })
  organizationId!: string;

  /** The connection whose credentials were asked for; null for the secrets of the run. */
  @Column({ type: 'uuid', nullable: true })
  connectorInstanceId!: string | null;

  @Column({ type: 'timestamptz', default: () => 'now()' })
  createdAt!: Date;
}
