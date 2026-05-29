import 'reflect-metadata';
import { Entity, getMetadataArgsStorage } from 'typeorm';
import { PrimaryUuidV7Column } from '../../src/shared/decorators/primary-uuid-v7-column.js';

@Entity('test_pk_entity')
class TestPkEntity {
  @PrimaryUuidV7Column()
  id!: string;
}

@Entity('test_pk_named')
class TestPkNamed {
  @PrimaryUuidV7Column('namedColumn')
  someProp!: string;
}

describe('PrimaryUuidV7Column', () => {
  const storage = getMetadataArgsStorage();

  it('registers a primary uuid column with uuidv7() default for the property', () => {
    const col = storage.columns.find((c) => c.target === TestPkEntity && c.propertyName === 'id');
    expect(col).toBeDefined();
    expect(col!.options.type).toBe('uuid');
    expect(col!.options.primary).toBe(true);
    const def = col!.options.default;
    expect(typeof def).toBe('function');
    expect((def as () => string)()).toBe('uuidv7()');
  });

  it('honors explicit column name override', () => {
    const col = storage.columns.find((c) => c.target === TestPkNamed && c.propertyName === 'someProp');
    expect(col).toBeDefined();
    expect(col!.options.name).toBe('namedColumn');
  });
});
