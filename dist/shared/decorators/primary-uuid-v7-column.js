"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrimaryUuidV7Column = void 0;
const typeorm_1 = require("typeorm");
const PrimaryUuidV7Column = (columnName) => (0, typeorm_1.PrimaryColumn)({
    name: columnName,
    type: 'uuid',
    default: () => 'uuidv7()',
});
exports.PrimaryUuidV7Column = PrimaryUuidV7Column;
