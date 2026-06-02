import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { AssignCategoriesDTO } from '../../src/templates/category.entity.js';

async function violations(payload: unknown) {
  const dto = plainToInstance(AssignCategoriesDTO, payload);
  const errs = await validate(dto as object, { whitelist: true });
  return errs.map((e) => ({ property: e.property, constraints: e.constraints }));
}

describe('AssignCategoriesDTO.categoryIds @IsUUID', () => {
  it('rejects an array containing a non-UUID string', async () => {
    const v = await violations({ categoryIds: ['not-a-uuid'] });
    expect(v.some((e) => e.property === 'categoryIds')).toBe(true);
  });

  it('rejects a mix of valid UUID and non-UUID', async () => {
    const v = await violations({
      categoryIds: ['7e2c4a30-7b9c-4f8a-9c1e-1234567890ab', 'bad-id'],
    });
    expect(v.some((e) => e.property === 'categoryIds')).toBe(true);
  });

  it('accepts an array of valid UUIDs', async () => {
    const v = await violations({
      categoryIds: [
        '7e2c4a30-7b9c-4f8a-9c1e-1234567890ab',
        'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      ],
    });
    expect(v.filter((e) => e.property === 'categoryIds')).toHaveLength(0);
  });

  it('accepts an empty array', async () => {
    const v = await violations({ categoryIds: [] });
    expect(v.filter((e) => e.property === 'categoryIds')).toHaveLength(0);
  });
});
