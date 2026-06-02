import {
  Column,
  CreateDateColumn,
  Entity,
  Unique,
  UpdateDateColumn,
} from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';

@Entity('trigger_poll_cursors')
@Unique(['triggerId'])
export class TriggerPollCursor {
  // PK strategy standardized onto uuidv7 (same as FlowRun / FlowRunVertexResult)
  // so id generation does not diverge across run-family tables. Previously used
  // @PrimaryGeneratedColumn('uuid') (uuidv4). The column type stays `uuid`, so
  // existing v4 rows are untouched; only the DB-side default for new inserts
  // changes to uuidv7(). Migration owner: Lane S (ALTER COLUMN ... SET DEFAULT
  // uuidv7() on trigger_poll_cursors.id).
  // DB-internal; not in API responses
  @PrimaryUuidV7Column()
  id: string;

  // DB-internal; not in API responses
  @Column({ type: 'uuid' })
  triggerId: string;

  // DB-internal; not in API responses
  @Column({ type: 'text', nullable: true })
  cursorValue: string | null;

  // DB-internal; not in API responses
  @Column({ type: 'uuid' })
  organizationId: string;

  // timestamptz to match the Agent reference shape; bare @CreateDateColumn
  // defaults to `timestamp without time zone`. Migration owner: Lane S.
  // DB-internal; not in API responses
  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  // DB-internal; not in API responses
  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;
}
