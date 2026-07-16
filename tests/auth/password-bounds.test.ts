// Password fields must cap length (finding roulette 1-2): unbounded strings
// feed zxcvbn (superlinear runtime) and bcrypt (silent 72-byte truncation).
import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreateUserDTO } from '../../src/auth/adminUser.dto.js';
import { ChangePasswordDTO, PasswordResetConfirmDTO } from '../../src/auth/auth.dto.js';

async function propErrors(instance: object, prop: string): Promise<number> {
  const errs = await validate(instance);
  const e = errs.find((x) => x.property === prop);
  return Object.keys(e?.constraints ?? {}).length;
}

describe('password length caps (@MaxLength 128)', () => {
  it('rejects a 129-char CreateUserDTO.temporaryPassword', async () => {
    const inst = plainToInstance(CreateUserDTO, {
      emailOrUserName: 'jane@acme.com',
      name: 'Jane',
      temporaryPassword: 'a'.repeat(129),
    });
    expect(await propErrors(inst, 'temporaryPassword')).toBeGreaterThan(0);
  });

  it('accepts a 128-char CreateUserDTO.temporaryPassword', async () => {
    const inst = plainToInstance(CreateUserDTO, {
      emailOrUserName: 'jane@acme.com',
      name: 'Jane',
      temporaryPassword: 'a'.repeat(128),
    });
    expect(await propErrors(inst, 'temporaryPassword')).toBe(0);
  });

  it('rejects a 129-char ChangePasswordDTO.newPassword', async () => {
    const inst = plainToInstance(ChangePasswordDTO, {
      oldPassword: 'x',
      newPassword: 'a'.repeat(129),
    });
    expect(await propErrors(inst, 'newPassword')).toBeGreaterThan(0);
  });

  it('accepts a 128-char ChangePasswordDTO.newPassword', async () => {
    const inst = plainToInstance(ChangePasswordDTO, {
      oldPassword: 'x',
      newPassword: 'a'.repeat(128),
    });
    expect(await propErrors(inst, 'newPassword')).toBe(0);
  });

  it('rejects a 129-char PasswordResetConfirmDTO.newPassword', async () => {
    const inst = plainToInstance(PasswordResetConfirmDTO, {
      token: 'a'.repeat(20),
      newPassword: 'a'.repeat(129),
    });
    expect(await propErrors(inst, 'newPassword')).toBeGreaterThan(0);
  });

  it('accepts a 128-char PasswordResetConfirmDTO.newPassword', async () => {
    const inst = plainToInstance(PasswordResetConfirmDTO, {
      token: 'a'.repeat(20),
      newPassword: 'a'.repeat(128),
    });
    expect(await propErrors(inst, 'newPassword')).toBe(0);
  });
});
