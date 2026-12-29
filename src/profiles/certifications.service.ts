import { Injectable } from '@nestjs/common';
import { ApiErrorCode, ApiException } from '../common/errors/api-error';
import { ProfileItemCreatedResponse, ProfileItemDto, ProfileItemListResponse } from './dto/profile-item.dto';
import { CertificationsRepository } from './ports/certifications.repository';

@Injectable()
export class CertificationsService {
  constructor(private readonly certifications: CertificationsRepository) {}

  async list(userId: string): Promise<ProfileItemListResponse> {
    const items = (await this.certifications.findByUserId(userId))
      .map(({ id, name, acquiredAt, createdAt }) => ({ id, name, acquiredAt, createdAt }));
    return { items, nextCursor: null, total: items.length };
  }

  async create(userId: string, input: ProfileItemDto): Promise<ProfileItemCreatedResponse> {
    const { id, createdAt } = await this.certifications.create(userId, input.name, input.acquiredAt ?? null);
    return { id, status: 'CREATED', createdAt };
  }

  async remove(userId: string, id: string): Promise<void> {
    if (!(await this.certifications.delete(userId, id))) {
      throw new ApiException(404, ApiErrorCode.RESOURCE_NOT_FOUND, '자격증을 찾을 수 없습니다.');
    }
  }
}
