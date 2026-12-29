import { DeviceEntity } from '../entities/device.entity';

export abstract class DevicesRepository {
  abstract register(userId: string, token: string, platform: string): Promise<Pick<DeviceEntity, 'id' | 'createdAt'>>;
  abstract remove(userId: string, id: string): Promise<boolean>;
}
