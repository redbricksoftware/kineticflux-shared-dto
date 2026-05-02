"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NODE_REGISTRY = void 0;
const httpRequest_1 = require("./defs/httpRequest");
exports.NODE_REGISTRY = Object.freeze({
    [httpRequest_1.httpRequestNodeDef.typeId]: httpRequest_1.httpRequestNodeDef,
});
