import 'reflect-metadata';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ApiException } from '../common/errors/api-error';
import { DevicesService } from './devices.service';
import { DevicesRepository } from './ports/devices.repository';

const createdAt = new Date('2026-01-01T00:00:00Z');
const repository: DevicesRepository = {
  register: async () => ({ id: 'device-1', createdAt }),
  remove: async (userId) => userId === 'owner',
};
const service = new DevicesService(repository);

test('register returns only the created shape', async () => {
  assert.deepEqual(await service.register('owner', { token: 't', platform: 'ios' }), { id: 'device-1', status: 'CREATED', createdAt });
});

test('remove is 404 for a device that is not the user\'s', async () => {
  await service.remove('owner', 'device-1');
  await assert.rejects(service.remove('other', 'device-1'), (error: unknown) => error instanceof ApiException && error.getStatus() === 404);
});
