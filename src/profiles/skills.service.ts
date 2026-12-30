import { Injectable } from '@nestjs/common';
import { ApiErrorCode, ApiException } from '../common/errors/api-error';
import { ProfileItemCreatedResponse, ProfileItemDto, ProfileItemListResponse } from './dto/profile-item.dto';
import { ProfileListQueryDto } from './dto/profile-list-query.dto';
import { SkillsRepository } from './ports/skills.repository';
import { decodeProfileCursor, encodeProfileCursor } from './profile-cursor';

@Injectable()
export class SkillsService {
  constructor(private readonly skills: SkillsRepository) {}

  async list(userId: string, query: ProfileListQueryDto): Promise<ProfileItemListResponse> {
    const page = await this.skills.list(userId, decodeProfileCursor(query.cursor), query.limit);
    const items = page.items.map(({ id, name, acquiredAt, metadata, createdAt }) => ({ id, name, acquiredAt, metadata, createdAt }));
    return { items, nextCursor: page.nextCursor ? encodeProfileCursor(page.nextCursor) : null, total: page.total };
  }

  async create(userId: string, input: ProfileItemDto): Promise<ProfileItemCreatedResponse> {
    const created = await this.skills.create(userId, input.name, input.acquiredAt ?? null, input.metadata ?? {});
    if (!created) throw new ApiException(409, ApiErrorCode.RESOURCE_CONFLICT, '이미 등록된 역량입니다.', 'name');
    return { id: created.id, status: 'CREATED', createdAt: created.createdAt };
  }

  async delete(userId: string, id: string): Promise<void> {
    if (!await this.skills.delete(userId, id)) {
      throw new ApiException(404, ApiErrorCode.RESOURCE_NOT_FOUND, '역량을 찾을 수 없습니다.');
    }
  }
}
