import 'reflect-metadata';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ApiException } from './errors/api-error';
import { decodeCursor, nextCursorOf } from './pagination';

const key = { at: new Date('2026-12-29T01:02:03.456Z'), id: '3f8ec4f0-0000-4000-8000-000000000001' };

test('round-trips the last served row and stops on the last page', () => {
  const cursor = nextCursorOf([key, key], 1, (row) => row);
  assert.deepEqual(decodeCursor(cursor!), key);
  assert.equal(nextCursorOf([key], 1, (row) => row), null);
});

test('rejects a malformed cursor', () => {
  for (const bad of ['', 'zzz', Buffer.from('1_nope').toString('base64url'), Buffer.from(`_${key.id}`).toString('base64url')]) {
    assert.throws(() => decodeCursor(bad), ApiException);
  }
});
