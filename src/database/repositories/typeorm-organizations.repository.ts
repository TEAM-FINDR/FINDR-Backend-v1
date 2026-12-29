import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { OrganizationEntity } from '../../organizations/entities/organization.entity';
import { OrganizationsRepository } from '../../organizations/ports/organizations.repository';

@Injectable()
export class TypeOrmOrganizationsRepository extends OrganizationsRepository {
  constructor(private readonly dataSource: DataSource) { super(); }

  findById(id: string) {
    return this.dataSource.getRepository(OrganizationEntity).findOneBy({ id });
  }
}
