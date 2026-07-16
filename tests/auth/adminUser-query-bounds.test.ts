// Security-relevant validation bounds on the admin users API (finding roulette 1-3).
import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { ListUsersQueryDTO, CreateUserDTO } from '../../src/auth/adminUser.dto.js';

async function propErrors(instance: object, prop: string): Promise<number> {
  const errs = await validate(instance);
  const e = errs.find((x) => x.property === prop);
  return Object.keys(e?.constraints ?? {}).length;
}

describe('ListUsersQueryDTO bounds', () => {
  it('rejects pageSize above 200', async () => {
    const inst = plainToInstance(ListUsersQueryDTO, { pageSize: 201 });
    expect(await propErrors(inst, 'pageSize')).toBeGreaterThan(0);
  });
  it('accepts pageSize of exactly 200', async () => {
    const inst = plainToInstance(ListUsersQueryDTO, { pageSize: 200 });
    expect(await propErrors(inst, 'pageSize')).toBe(0);
  });
  it('rejects page below 1', async () => {
    const inst = plainToInstance(ListUsersQueryDTO, { page: 0 });
    expect(await propErrors(inst, 'page')).toBeGreaterThan(0);
  });
  it('rejects an unknown status value', async () => {
    const inst = plainToInstance(ListUsersQueryDTO, { status: 'archived' });
    expect(await propErrors(inst, 'status')).toBeGreaterThan(0);
  });
  it('rejects an unknown platformRole value', async () => {
    const inst = plainToInstance(ListUsersQueryDTO, { platformRole: 'ADMIN' });
    expect(await propErrors(inst, 'platformRole')).toBeGreaterThan(0);
  });
  it('accepts NONE as a platformRole filter', async () => {
    const inst = plainToInstance(ListUsersQueryDTO, { platformRole: 'NONE' });
    expect(await propErrors(inst, 'platformRole')).toBe(0);
  });
});

describe('CreateUserDTO bounds', () => {
  it('rejects a non-email emailOrUserName', async () => {
    const inst = plainToInstance(CreateUserDTO, {
      emailOrUserName: 'not-an-email',
      name: 'Jane',
      temporaryPassword: 'temp-correct-horse-staple',
    });
    expect(await propErrors(inst, 'emailOrUserName')).toBeGreaterThan(0);
  });
  it('rejects a temporaryPassword shorter than 12 chars', async () => {
    const inst = plainToInstance(CreateUserDTO, {
      emailOrUserName: 'jane@acme.com',
      name: 'Jane',
      temporaryPassword: 'short',
    });
    expect(await propErrors(inst, 'temporaryPassword')).toBeGreaterThan(0);
  });
});
