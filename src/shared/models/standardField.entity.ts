import { CreateDateColumn, DeleteDateColumn, JoinColumn, ManyToOne, Relation, UpdateDateColumn } from 'typeorm';
import { User } from '../../auth';

export abstract class StandardFields {
  @DeleteDateColumn()
  deletedDate?: Date;

  @CreateDateColumn({ name: 'createdDate' })
  createdDate?: Date;

  @UpdateDateColumn({ name: 'updatedDate' })
  updatedDate?: Date;

  @ManyToOne(() => User, (entity) => entity.userId)
  @JoinColumn({ name: 'modifiedByUserId', referencedColumnName: 'userId' })
  modifiedByUser: Relation<User>;
}
