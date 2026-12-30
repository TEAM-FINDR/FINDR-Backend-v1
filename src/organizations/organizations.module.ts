import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeOrmOrganizationsRepository } from '../database/repositories/typeorm-organizations.repository';
import { OrganizationEntity } from './entities/organization.entity';
import { OrganizationsController } from './organizations.controller';
import { OrganizationsService } from './organizations.service';
import { OrganizationsRepository } from './ports/organizations.repository';

@Module({
  imports: [TypeOrmModule.forFeature([OrganizationEntity])],
  controllers: [OrganizationsController],
  providers: [OrganizationsService, { provide: OrganizationsRepository, useClass: TypeOrmOrganizationsRepository }],
  exports: [OrganizationsService],
})
export class OrganizationsModule {}
