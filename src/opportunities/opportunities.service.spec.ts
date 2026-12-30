import 'reflect-metadata';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ConfigService } from '@nestjs/config';
import { decodeCursor } from '../common/pagination';
import { OrganizationsService } from '../organizations/organizations.service';
import { OpportunitiesService } from './opportunities.service';
import { NO_DEADLINE, OpportunitiesRepository, OpportunityDetail, OpportunityRow } from './ports/opportunities.repository';

const at = new Date('2026-01-01T00:00:00Z');
const id = '3f8ec4f0-0000-4000-8000-000000000001';
const row = { id, title: 't', deadlineAt: null, createdAt: at } as OpportunityRow;
const service = (fake: Partial<OpportunitiesRepository>) => new OpportunitiesService(
  fake as OpportunitiesRepository,
  {} as OrganizationsService,
  new ConfigService({ WEB_APP_URL: 'https://findr.test/' }),
);
const notFound = { status: 404, code: 'RESOURCE_NOT_FOUND' };

test('cursor follows the sort column, and createdAt stays out of items', async () => {
  const opportunities = service({ list: async () => ({ rows: [row, row], total: 2 }) });

  const latest = await opportunities.list({ limit: 1, sort: 'latest' });
  const deadline = await opportunities.list({ limit: 1, sort: 'deadline' });

  assert.deepEqual(decodeCursor(latest.nextCursor!), { at, id });
  assert.deepEqual(decodeCursor(deadline.nextCursor!), { at: NO_DEADLINE, id });
  assert.equal('createdAt' in latest.items[0], false);
});

test('a hidden or missing opportunity is 404 everywhere', async () => {
  const opportunities = service({ findDetail: async () => null });

  await assert.rejects(opportunities.get(id), notFound);
  await assert.rejects(opportunities.share(id), notFound);
  await assert.rejects(opportunities.apply('u', id, { source: 'APP' }), notFound);
});

test('apply records a click only when there is an apply link', async () => {
  let applyUrl: string | null = null;
  const clicks: unknown[] = [];
  const opportunities = service({
    findDetail: async () => ({ id, applyUrl }) as OpportunityDetail,
    recordApplyClick: async (...args) => { clicks.push(args); return { id: 'c', createdAt: at }; },
  });

  await assert.rejects(opportunities.apply('u', id, { source: 'WEB' }), notFound);
  assert.equal(clicks.length, 0);

  applyUrl = 'https://apply.test';
  assert.deepEqual(await opportunities.apply('u', id, { source: 'WEB' }), { id: 'c', status: 'CREATED', createdAt: at, applyUrl });
  assert.deepEqual(clicks, [['u', id, 'WEB']]);
  assert.deepEqual(await opportunities.share(id), { url: `https://findr.test/opportunities/${id}` });
});
