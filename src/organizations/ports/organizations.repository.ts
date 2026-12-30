import { OrganizationEntity } from '../entities/organization.entity';

export abstract class OrganizationsRepository {
  abstract findById(id: string): Promise<OrganizationEntity | null>;
}
