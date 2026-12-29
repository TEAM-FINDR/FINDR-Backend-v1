import { Injectable } from '@nestjs/common';
import { ApiErrorCode, ApiException } from '../common/errors/api-error';
import { OrganizationsRepository } from './ports/organizations.repository';

@Injectable()
export class OrganizationsService {
  constructor(private readonly organizations: OrganizationsRepository) {}

  async get(id: string): Promise<{ id: string; name: string }> {
    const organization = await this.organizations.findById(id);
    if (!organization) throw new ApiException(404, ApiErrorCode.RESOURCE_NOT_FOUND, '기관을 찾을 수 없습니다.');
    return { id: organization.id, name: organization.name };
  }
}
