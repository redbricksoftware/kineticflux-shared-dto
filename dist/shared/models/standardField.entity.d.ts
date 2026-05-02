import { Relation } from 'typeorm';
import { User } from '../../auth';
export declare abstract class StandardFields {
    deletedDate?: Date;
    createdDate?: Date;
    updatedDate?: Date;
    modifiedByUser: Relation<User>;
}
