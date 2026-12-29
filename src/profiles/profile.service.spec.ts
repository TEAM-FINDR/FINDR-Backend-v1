import 'reflect-metadata';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ApiException } from '../common/errors/api-error';
import { GlobalValidationPipe } from '../common/pipes/global-validation.pipe';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfileRepository } from './ports/profile.repository';
import { ProfileService } from './profile.service';

const updatedAt = new Date('2026-01-01T00:00:00Z');

function fake(overrides: Partial<ProfileRepository> = {}): ProfileRepository {
  return { findByUserId: async () => null, upsert: async () => updatedAt, ...overrides };
}

const validate = (body: unknown) => new GlobalValidationPipe().transform(body, { type: 'body', metatype: UpdateProfileDto });
const invalid = (field?: string) => (error: unknown) =>
  error instanceof ApiException && error.getStatus() === 400 && error.field === field;

test('get returns empty values when there is no row', async () => {
  assert.deepEqual(await new ProfileService(fake()).get('u1'), {
    birthYear: null, region: null, status: null, interests: [], updatedAt: null,
  });
});

test('update rejects a body with no fields', async () => {
  const service = new ProfileService(fake({ upsert: async () => assert.fail('must not write') }));
  await assert.rejects(service.update('u1', await validate({})), invalid());
});

test('update passes null through to clear and returns ACTIVE', async () => {
  let saved: UpdateProfileDto | undefined;
  const service = new ProfileService(fake({ upsert: async (_, changes) => { saved = changes; return updatedAt; } }));
  assert.deepEqual(await service.update('u1', await validate({ region: null })), { id: 'u1', status: 'ACTIVE', updatedAt });
  assert.deepEqual({ ...saved }, { region: null });
});

test('dto trims and accepts the boundaries', async () => {
  const year = new Date().getFullYear();
  assert.deepEqual({ ...(await validate({ birthYear: year, region: ' 서울 ', interests: [' a '] })) },
    { birthYear: year, region: '서울', interests: ['a'] });
});

test('dto rejects invalid values with the field', async () => {
  const cases: [string, unknown][] = [
    ['birthYear', 1899], ['birthYear', new Date().getFullYear() + 1], ['birthYear', '2000'],
    ['region', '  '], ['status', 'a'.repeat(51)],
    ['interests', null], ['interests', ['a', ' a ']], ['interests', Array.from({ length: 21 }, (_, i) => `${i}`)],
    ['interests', [1]], ['unknown', 1],
  ];
  for (const [field, value] of cases) await assert.rejects(validate({ [field]: value }), invalid(field), `${field}: ${value}`);
});
