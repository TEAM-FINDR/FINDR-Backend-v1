import 'reflect-metadata';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ExperiencesService } from './experiences.service';
import { ExperiencesRepository } from './ports/experiences.repository';

const at = new Date('2026-01-01T00:00:00Z');
const service = (fake: Partial<ExperiencesRepository>) => new ExperiencesService(fake as ExperiencesRepository);

test('update keeps an omitted acquiredAt and clears on null', async () => {
  const changes: unknown[] = [];
  const experiences = service({ update: async (_userId, _id, value) => { changes.push(value); return at; } });

  assert.deepEqual(await experiences.update('u', 'e', { name: 'a', acquiredAt: undefined }), { id: 'e', status: 'ACTIVE', updatedAt: at });
  await experiences.update('u', 'e', { name: 'a', acquiredAt: null });

  assert.deepStrictEqual(changes, [{ name: 'a' }, { name: 'a', acquiredAt: null }]);
});

test('update and delete give 404 when the user has no such row', async () => {
  const experiences = service({ update: async () => null, delete: async () => false });
  const notFound = { status: 404, code: 'RESOURCE_NOT_FOUND' };

  await assert.rejects(experiences.update('u', 'e', { name: 'a' }), notFound);
  await assert.rejects(experiences.delete('u', 'e'), notFound);
});
