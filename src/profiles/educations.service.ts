import { Injectable } from '@nestjs/common';
import { ApiErrorCode, ApiException } from '../common/errors/api-error';
import { CursorQueryDto, decodeCursor, nextCursorOf } from '../common/pagination';
import { ProfileItemCreatedResponse, ProfileItemDto, ProfileItemListResponse } from './dto/profile-item.dto';
import { EducationsRepository } from './ports/educations.repository';

@Injectable()
export class EducationsService {
  constructor(private readonly educations: EducationsRepository) {}

  async list(userId: string, { cursor, limit }: CursorQueryDto): Promise<ProfileItemListResponse> {
    const [rows, total] = await Promise.all([
      this.educations.findPage(userId, limit + 1, decodeCursor(cursor)),
      this.educations.count(userId),
    ]);
    const items = rows.slice(0, limit)
      .map(({ id, name, acquiredAt, metadata, createdAt }) => ({ id, name, acquiredAt, metadata, createdAt }));
    return {
      items,
      nextCursor: nextCursorOf(rows, limit, ({ createdAt, id }) => ({ at: createdAt, id })),
      total,
    };
  }

  async create(userId: string, input: ProfileItemDto): Promise<ProfileItemCreatedResponse> {
    const { id, createdAt } = await this.educations.create(userId, input.name, input.acquiredAt ?? null, input.metadata ?? {});
    return { id, status: 'CREATED', createdAt };
  }

  async remove(userId: string, id: string): Promise<void> {
    if (!(await this.educations.delete(userId, id))) {
      throw new ApiException(404, ApiErrorCode.RESOURCE_NOT_FOUND, '학력을 찾을 수 없습니다.');
    }
  }
}
