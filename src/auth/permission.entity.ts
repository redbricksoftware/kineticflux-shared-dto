import { Column, Entity, Index, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { PermissionENUM } from '../shared/enums/permission.enum';
import { StandardFields } from '../shared/models/standardField.entity';
import { RolePermission } from './rolePermission.entity';

@Entity('Permissions')
export class Permission {
  @PrimaryGeneratedColumn('uuid')
  permissionId: string;

  @Column({ nullable: false })
  name: string;

  @Column({ nullable: true })
  description?: string;

  @Index({ unique: true })
  @Column({ type: 'enum', enum: PermissionENUM, nullable: false })
  permissionENUM: PermissionENUM;

  @OneToMany(() => RolePermission, (entity) => entity.permission)
  rolePermissions: RolePermission[];

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}
