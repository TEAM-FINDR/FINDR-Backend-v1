import { Injectable } from '@nestjs/common';
import { ApiErrorCode, ApiException } from '../common/errors/api-error';
import { ProfileItemCreatedResponse, ProfileItemDto, ProfileItemListResponse } from './dto/profile-item.dto';
import { SkillsRepository } from './ports/skills.repository';

@Injectable()
export class SkillsService {
  constructor(private readonly skills: SkillsRepository) {}

  async list(userId: string): Promise<ProfileItemListResponse> {
    const items = (await this.skills.list(userId)).map(({ id, name, acquiredAt, createdAt }) => ({ id, name, acquiredAt, createdAt }));
    return { items, nextCursor: null, total: items.length };
  }

  async create(userId: string, input: ProfileItemDto): Promise<ProfileItemCreatedResponse> {
    const created = await this.skills.create(userId, input.name, input.acquiredAt ?? null);
    if (!created) throw new ApiException(409, ApiErrorCode.RESOURCE_CONFLICT, '이미 등록된 역량입니다.', 'name');
    return { id: created.id, status: 'CREATED', createdAt: created.createdAt };
  }

  async delete(userId: string, id: string): Promise<void> {
    if (!await this.skills.delete(userId, id)) {
      throw new ApiException(404, ApiErrorCode.RESOURCE_NOT_FOUND, '역량을 찾을 수 없습니다.');
    }
  }
}
