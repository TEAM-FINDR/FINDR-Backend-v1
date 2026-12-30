import 'reflect-metadata';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ApiException } from '../common/errors/api-error';
import { CertificationsService } from './certifications.service';
import { CertificationsRepository } from './ports/certifications.repository';

const createdAt = new Date('2026-01-01T00:00:00Z');
const row = { id: 'c1', userId: 'u1', name: 'SQLD', acquiredAt: null, createdAt };

function fake(overrides: Partial<CertificationsRepository> = {}): CertificationsRepository {
  return { list: async () => ({ items: [row], nextCursor: null, total: 1 }), create: async () => row, delete: async () => true, ...overrides };
}

test('list maps rows without userId', async () => {
  assert.deepEqual(await new CertificationsService(fake()).list('u1', { limit: 20 }), {
    items: [{ id: 'c1', name: 'SQLD', acquiredAt: null, createdAt }], nextCursor: null, total: 1,
  });
});

test('create stores an omitted acquiredAt as null', async () => {
  let saved: unknown;
  const service = new CertificationsService(fake({ create: async (...args) => { saved = args; return row; } }));
  assert.deepEqual(await service.create('u1', { name: 'SQLD' }), { id: 'c1', status: 'CREATED', createdAt });
  assert.deepEqual(saved, ['u1', 'SQLD', null]);
});

test('remove throws 404 when nothing matched', async () => {
  const service = new CertificationsService(fake({ delete: async () => false }));
  await assert.rejects(service.remove('u2', 'c1'), (error) => error instanceof ApiException && error.getStatus() === 404);
});
