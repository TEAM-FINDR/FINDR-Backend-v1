import { Injectable } from '@nestjs/common';
import { ApiErrorCode, ApiException } from '../common/errors/api-error';
import { ProfileItemCreatedResponse, ProfileItemDto, ProfileItemListResponse } from './dto/profile-item.dto';
import { ExperiencesRepository } from './ports/experiences.repository';

const notFound = () => new ApiException(404, ApiErrorCode.RESOURCE_NOT_FOUND, '경험을 찾을 수 없습니다.');

@Injectable()
export class ExperiencesService {
  constructor(private readonly experiences: ExperiencesRepository) {}

  async list(userId: string): Promise<ProfileItemListResponse> {
    const items = (await this.experiences.list(userId))
      .map(({ id, name, acquiredAt, createdAt }) => ({ id, name, acquiredAt, createdAt }));
    return { items, nextCursor: null, total: items.length };
  }

  async create(userId: string, { name, acquiredAt = null }: ProfileItemDto): Promise<ProfileItemCreatedResponse> {
    const { id, createdAt } = await this.experiences.create(userId, { name, acquiredAt });
    return { id, status: 'CREATED', createdAt };
  }

  async update(userId: string, id: string, { name, acquiredAt }: ProfileItemDto) {
    // omitted keeps the stored date, null clears it
    const updatedAt = await this.experiences.update(userId, id, { name, ...(acquiredAt !== undefined && { acquiredAt }) });
    if (!updatedAt) throw notFound();
    return { id, status: 'ACTIVE' as const, updatedAt };
  }

  async delete(userId: string, id: string): Promise<void> {
    if (!(await this.experiences.delete(userId, id))) throw notFound();
  }
}
