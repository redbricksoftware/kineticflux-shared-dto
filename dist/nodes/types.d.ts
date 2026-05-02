export type FieldKind = {
    kind: 'text';
} | {
    kind: 'number';
} | {
    kind: 'boolean';
} | {
    kind: 'json';
} | {
    kind: 'enum';
    values: readonly string[];
} | {
    kind: 'secret';
};
export interface NodeFieldDef {
    name: string;
    field: FieldKind;
    required: boolean;
    label?: string;
}
export interface NodeTypeDef {
    typeId: string;
    version: number;
    label: string;
    fields: readonly NodeFieldDef[];
}
