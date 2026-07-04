/**
 * DTO-SEC-020: ProServiceQuoteSettings.webhookSecretEncrypted is a secret-bearing
 * column and must carry the house serialization guard (@Exclude({toPlainOnly})),
 * matching Agent token-hashes / User.hashedPassword, so a ClassSerializerInterceptor
 * or structured log of the entity never emits the ciphertext blob.
 */
import 'reflect-metadata';
import { instanceToPlain } from 'class-transformer';
import { ProServiceQuoteSettings } from '../../src/pro-service-quote/entities/pro-service-quote-settings.entity.js';

function buildSettings(): ProServiceQuoteSettings {
  return Object.assign(new ProServiceQuoteSettings(), {
    id: 'singleton' as const,
    defaultRateLowPerHour: '100.00',
    defaultRateHighPerHour: '250.00',
    webhookUrl: 'https://example.com/hook',
    webhookSecretEncrypted: 'enc:v1:ciphertextblob',
    updatedByUserId: null,
    updatedBy: null,
    updatedAt: new Date('2026-07-01T00:00:00.000Z'),
  });
}

describe('ProServiceQuoteSettings serialization (DTO-SEC-020)', () => {
  it('excludes webhookSecretEncrypted from instanceToPlain output', () => {
    const plain = instanceToPlain(buildSettings());
    expect(plain).not.toHaveProperty('webhookSecretEncrypted');
  });

  it('still serializes non-sensitive fields', () => {
    const plain = instanceToPlain(buildSettings());
    expect(plain).toMatchObject({
      id: 'singleton',
      defaultRateLowPerHour: '100.00',
      webhookUrl: 'https://example.com/hook',
    });
  });
});
