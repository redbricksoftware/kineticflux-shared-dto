import { Relation } from 'typeorm';
import type { User } from '../../auth/user.entity.js';
export declare abstract class StandardFields {
    deletedDate?: Date;
    createdDate?: Date;
    updatedDate?: Date;
    modifiedByUser: Relation<User>;
}
