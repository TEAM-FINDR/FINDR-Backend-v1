import { Injectable } from '@nestjs/common';
import { ApiErrorCode, ApiException } from '../common/errors/api-error';
import { ProfileItemCreatedResponse, ProfileItemDto, ProfileItemListResponse } from './dto/profile-item.dto';
import { EducationsRepository } from './ports/educations.repository';

@Injectable()
export class EducationsService {
  constructor(private readonly educations: EducationsRepository) {}

  async list(userId: string): Promise<ProfileItemListResponse> {
    const items = (await this.educations.findByUserId(userId))
      .map(({ id, name, acquiredAt, createdAt }) => ({ id, name, acquiredAt, createdAt }));
    return { items, nextCursor: null, total: items.length };
  }

  async create(userId: string, input: ProfileItemDto): Promise<ProfileItemCreatedResponse> {
    const { id, createdAt } = await this.educations.create(userId, input.name, input.acquiredAt ?? null);
    return { id, status: 'CREATED', createdAt };
  }

  async remove(userId: string, id: string): Promise<void> {
    if (!(await this.educations.delete(userId, id))) {
      throw new ApiException(404, ApiErrorCode.RESOURCE_NOT_FOUND, '학력을 찾을 수 없습니다.');
    }
  }
}
