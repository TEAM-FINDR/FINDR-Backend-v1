import 'reflect-metadata';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ApiException } from '../common/errors/api-error';
import { SkillsRepository } from './ports/skills.repository';
import { SkillsService } from './skills.service';

const service = (overrides: Partial<SkillsRepository>) => new SkillsService(overrides as SkillsRepository);

test('lists without leaking userId', async () => {
  const row = { id: 's1', userId: 'u1', name: 'TypeScript', acquiredAt: null, createdAt: new Date() };
  const { userId: _, ...item } = row;
  assert.deepEqual(await service({ list: async () => ({ items: [row], nextCursor: null, total: 1 }) }).list('u1', { limit: 20 }), {
    items: [item], nextCursor: null, total: 1,
  });
});

test('maps a duplicate name to 409 on name', async () => {
  await assert.rejects(service({ create: async () => null }).create('u1', { name: 'typescript' }),
    (error) => error instanceof ApiException && error.getStatus() === 409 && error.code === 'RESOURCE_CONFLICT' && error.field === 'name');
});

test('maps an unmatched delete to 404', async () => {
  await assert.rejects(service({ delete: async () => false }).delete('u1', 's1'),
    (error) => error instanceof ApiException && error.getStatus() === 404 && error.code === 'RESOURCE_NOT_FOUND');
});
