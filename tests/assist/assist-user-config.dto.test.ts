import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { UpdateAssistUserConfigDTO } from '../../src/assist/assistUserConfig.dto.js';

function parse(baseUrl: unknown) {
  const dto = plainToInstance(UpdateAssistUserConfigDTO, { baseUrl });
  return { dto, errors: validateSync(dto, { whitelist: true, forbidNonWhitelisted: true }) };
}

// shared-dto-001-02: svc falls back with `baseUrl ?? default`, which '' defeats.
describe('UpdateAssistUserConfigDTO.baseUrl', () => {
  it.each(['', '   ', null])('treats %j as clearing the override', (value) => {
    const { dto, errors } = parse(value);
    expect(errors).toHaveLength(0);
    expect(dto.baseUrl).toBeNull();
  });

  it('leaves an omitted baseUrl undefined, so a patch does not clear it', () => {
    expect(plainToInstance(UpdateAssistUserConfigDTO, { modelId: 'llama3' }).baseUrl).toBeUndefined();
  });

  it.each(['http://localhost:11434', 'https://ollama.example.com/v1', 'http://ollama:11434'])('accepts %s', (value) => {
    expect(parse(value).errors).toHaveLength(0);
  });

  it.each(['not a url', 'ollama.example.com', 'ftp://ollama.example.com', 7])('rejects %j', (value) => {
    expect(parse(value).errors.map((e) => e.property)).toEqual(['baseUrl']);
  });
});
