import { PrimaryColumn } from 'typeorm';

export const PrimaryUuidV7Column = (columnName?: string) =>
  PrimaryColumn({
    name: columnName,
    type: 'uuid',
    default: () => 'uuidv7()',
  });
