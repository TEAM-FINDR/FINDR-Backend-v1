import { Injectable } from '@nestjs/common';
import { ApiErrorCode, ApiException } from '../common/errors/api-error';
import { ProfileItemCreatedResponse, ProfileItemDto, ProfileItemListResponse } from './dto/profile-item.dto';
import { ProfileListQueryDto } from './dto/profile-list-query.dto';
import { CertificationsRepository } from './ports/certifications.repository';
import { decodeProfileCursor, encodeProfileCursor } from './profile-cursor';

@Injectable()
export class CertificationsService {
  constructor(private readonly certifications: CertificationsRepository) {}

  async list(userId: string, query: ProfileListQueryDto): Promise<ProfileItemListResponse> {
    const page = await this.certifications.list(userId, decodeProfileCursor(query.cursor), query.limit);
    const items = page.items.map(({ id, name, acquiredAt, metadata, createdAt }) => ({ id, name, acquiredAt, metadata, createdAt }));
    return { items, nextCursor: page.nextCursor ? encodeProfileCursor(page.nextCursor) : null, total: page.total };
  }

  async create(userId: string, input: ProfileItemDto): Promise<ProfileItemCreatedResponse> {
    const { id, createdAt } = await this.certifications.create(userId, input.name, input.acquiredAt ?? null, input.metadata ?? {});
    return { id, status: 'CREATED', createdAt };
  }

  async remove(userId: string, id: string): Promise<void> {
    if (!(await this.certifications.delete(userId, id))) {
      throw new ApiException(404, ApiErrorCode.RESOURCE_NOT_FOUND, '자격증을 찾을 수 없습니다.');
    }
  }
}
