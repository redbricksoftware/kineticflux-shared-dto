// Temporary placeholder so StandardFields can reference User as a runtime value
// (TypeORM's `() => User` decorator factory needs the value, not just the type)
// before the real entity lands in Task 3. Replaced by `user.entity.ts` in Task 3.
export class User {
  userId!: string;
}
