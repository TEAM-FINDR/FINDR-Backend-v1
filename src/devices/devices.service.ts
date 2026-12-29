import { Injectable } from '@nestjs/common';
import { ApiErrorCode, ApiException } from '../common/errors/api-error';
import { RegisterDeviceDto } from './dto/register-device.dto';
import { DevicesRepository } from './ports/devices.repository';

@Injectable()
export class DevicesService {
  constructor(private readonly devices: DevicesRepository) {}

  async register(userId: string, { token, platform }: RegisterDeviceDto) {
    const { id, createdAt } = await this.devices.register(userId, token, platform);
    return { id, status: 'CREATED' as const, createdAt };
  }

  async remove(userId: string, id: string) {
    if (!(await this.devices.remove(userId, id))) {
      throw new ApiException(404, ApiErrorCode.RESOURCE_NOT_FOUND, '기기를 찾을 수 없습니다.');
    }
  }
}
