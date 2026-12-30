import 'reflect-metadata';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ApiException } from '../common/errors/api-error';
import { decodeCursor } from '../common/pagination';
import { NotificationsService } from './notifications.service';
import { NotificationsRepository } from './ports/notifications.repository';

const createdAt = new Date('2026-01-01T00:00:00Z');
const id = '3f2b8c1e-5a4d-4e6f-9b0a-1c2d3e4f5a6b';
const row = { id, userId: 'u1', type: 'deadline', title: 't', body: 'b', opportunityId: null, dedupeKey: 'k', readAt: null, createdAt };

function fake(overrides: Partial<NotificationsRepository> = {}): NotificationsRepository {
  return {
    findPage: async () => [row],
    count: async (_userId, unreadOnly) => (unreadOnly ? 2 : 5),
    markRead: async () => createdAt,
    markAllRead: async () => 2,
    ...overrides,
  };
}

test('list hides internal columns and counts every notification', async () => {
  assert.deepEqual(await new NotificationsService(fake()).list('u1', { limit: 20 }), {
    items: [{ id, type: 'deadline', title: 't', body: 'b', opportunityId: null, readAt: null, createdAt }],
    nextCursor: null, total: 5, unreadCount: 2,
  });
});

test('unreadOnly filters rows and total, and an extra row yields a cursor', async () => {
  let asked: unknown[] = [];
  const service = new NotificationsService(fake({ findPage: async (...args) => { asked = args; return [row, row]; } }));
  const page = await service.list('u1', { limit: 1, unreadOnly: 'true' });
  assert.deepEqual(asked, ['u1', true, 2, null]);
  assert.equal(page.items.length, 1);
  assert.equal(page.total, 2);
  assert.deepEqual(decodeCursor(page.nextCursor!), { at: createdAt, id });
});

test('markRead returns the read time, or 404 when nothing matched', async () => {
  assert.deepEqual(await new NotificationsService(fake()).markRead('u1', id), { id, status: 'ACTIVE', updatedAt: createdAt });
  const service = new NotificationsService(fake({ markRead: async () => null }));
  await assert.rejects(service.markRead('u2', id), (error) => error instanceof ApiException && error.getStatus() === 404);
});
