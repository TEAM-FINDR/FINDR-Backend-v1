import { Injectable } from '@nestjs/common';
import { ApiErrorCode, ApiException } from '../common/errors/api-error';
import { ProfileItemCreatedResponse, ProfileItemDto, ProfileItemListResponse } from './dto/profile-item.dto';
import { ProfileListQueryDto } from './dto/profile-list-query.dto';
import { ExperiencesRepository } from './ports/experiences.repository';
import { decodeProfileCursor, encodeProfileCursor } from './profile-cursor';

const notFound = () => new ApiException(404, ApiErrorCode.RESOURCE_NOT_FOUND, '경험을 찾을 수 없습니다.');

@Injectable()
export class ExperiencesService {
  constructor(private readonly experiences: ExperiencesRepository) {}

  async list(userId: string, query: ProfileListQueryDto): Promise<ProfileItemListResponse> {
    const page = await this.experiences.list(userId, decodeProfileCursor(query.cursor), query.limit);
    const items = page.items.map(({ id, name, acquiredAt, metadata, createdAt }) => ({ id, name, acquiredAt, metadata, createdAt }));
    return { items, nextCursor: page.nextCursor ? encodeProfileCursor(page.nextCursor) : null, total: page.total };
  }

  async create(userId: string, { name, acquiredAt = null, metadata = {} }: ProfileItemDto): Promise<ProfileItemCreatedResponse> {
    const { id, createdAt } = await this.experiences.create(userId, { name, acquiredAt, metadata });
    return { id, status: 'CREATED', createdAt };
  }

  async update(userId: string, id: string, { name, acquiredAt, metadata }: ProfileItemDto) {
    // omitted keeps the stored date, null clears it
    const updatedAt = await this.experiences.update(userId, id, {
      name,
      ...(acquiredAt !== undefined && { acquiredAt }),
      ...(metadata !== undefined && { metadata }),
    });
    if (!updatedAt) throw notFound();
    return { id, status: 'ACTIVE' as const, updatedAt };
  }

  async delete(userId: string, id: string): Promise<void> {
    if (!(await this.experiences.delete(userId, id))) throw notFound();
  }
}
