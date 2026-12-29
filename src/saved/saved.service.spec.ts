import 'reflect-metadata';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { decodeCursor } from '../common/pagination';
import { OpportunitiesService } from '../opportunities/opportunities.service';
import { SavedRepository } from './ports/saved.repository';
import { SavedService } from './saved.service';

const createdAt = new Date('2026-01-01T00:00:00Z');
const row = (n: number) => ({
  id: `00000000-0000-4000-8000-00000000000${n}`, userId: 'u1', opportunityId: `o${n}`, createdAt,
});

function fake(overrides: Partial<SavedRepository> = {}): SavedRepository {
  return { save: async () => row(1), remove: async () => {}, findPage: async () => [], count: async () => 0, ...overrides };
}
const opportunities = (overrides: object) => overrides as OpportunitiesService;

test('save does not write when the opportunity is not public', async () => {
  const hidden = new Error('404');
  let written = false;
  const service = new SavedService(
    fake({ save: async () => { written = true; return row(1); } }),
    opportunities({ assertPublic: async () => { throw hidden; } }),
  );
  await assert.rejects(service.save('u1', 'o1'), hidden);
  assert.equal(written, false);
});

test('list keeps saved order, nulls non-public ones and cuts the lookahead row', async () => {
  const summaries = [{ id: 'o2' }, { id: 'o1' }];
  let asked: string[] = [];
  const service = new SavedService(
    fake({ findPage: async () => [row(1), row(3), row(2), row(4)], count: async () => 4 }),
    opportunities({ findSummaries: async (ids: string[]) => { asked = ids; return summaries; } }),
  );
  const { items, nextCursor, total } = await service.list('u1', { limit: 3 });
  assert.deepEqual(asked, ['o1', 'o3', 'o2']);
  assert.deepEqual(items.map((item) => [item.opportunityId, item.opportunity?.id ?? null]), [['o1', 'o1'], ['o3', null], ['o2', 'o2']]);
  assert.deepEqual(decodeCursor(nextCursor!), { at: createdAt, id: row(2).id });
  assert.equal(total, 4);
});
