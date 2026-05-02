"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.httpRequestNodeDef = void 0;
exports.httpRequestNodeDef = {
    typeId: 'httpRequest',
    version: 1,
    label: 'HTTP Request',
    fields: [
        { name: 'method', field: { kind: 'enum', values: ['GET', 'POST', 'PUT', 'DELETE'] }, required: true, label: 'Method' },
        { name: 'url', field: { kind: 'text' }, required: true, label: 'URL' },
        { name: 'apiKey', field: { kind: 'secret' }, required: false, label: 'API Key' },
        { name: 'timeoutMs', field: { kind: 'number' }, required: false, label: 'Timeout (ms)' },
        { name: 'headers', field: { kind: 'json' }, required: false, label: 'Headers' },
    ],
};
