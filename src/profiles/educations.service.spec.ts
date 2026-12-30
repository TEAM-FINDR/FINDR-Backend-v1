import 'reflect-metadata';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ApiException } from '../common/errors/api-error';
import { EducationsService } from './educations.service';
import { EducationsRepository } from './ports/educations.repository';

const createdAt = new Date('2026-01-01T00:00:00Z');
const row = { id: 'e1', userId: 'u1', name: '컴퓨터공학과', acquiredAt: null, createdAt };

function fake(overrides: Partial<EducationsRepository> = {}): EducationsRepository {
  return { findPage: async () => [row], count: async () => 1, create: async () => row, delete: async () => true, ...overrides };
}

test('list maps rows without userId', async () => {
  assert.deepEqual(await new EducationsService(fake()).list('u1', { limit: 20 }), {
    items: [{ id: 'e1', name: '컴퓨터공학과', acquiredAt: null, createdAt }], nextCursor: null, total: 1,
  });
});

test('create stores an omitted acquiredAt as null', async () => {
  let saved: unknown;
  const service = new EducationsService(fake({ create: async (...args) => { saved = args; return row; } }));
  assert.deepEqual(await service.create('u1', { name: '컴퓨터공학과' }), { id: 'e1', status: 'CREATED', createdAt });
  assert.deepEqual(saved, ['u1', '컴퓨터공학과', null]);
});

test('remove throws 404 when nothing matched', async () => {
  const service = new EducationsService(fake({ delete: async () => false }));
  await assert.rejects(service.remove('u2', 'e1'), (error) => error instanceof ApiException && error.getStatus() === 404);
});
