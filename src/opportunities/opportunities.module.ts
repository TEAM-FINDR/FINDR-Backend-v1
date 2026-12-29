import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { TypeOrmOpportunitiesRepository } from '../database/repositories/typeorm-opportunities.repository';
import { OrganizationsModule } from '../organizations/organizations.module';
import { OpportunityApplyClickEntity } from './entities/opportunity-apply-click.entity';
import { OpportunityEntity } from './entities/opportunity.entity';
import { OpportunitiesController } from './opportunities.controller';
import { OpportunitiesService } from './opportunities.service';
import { OrganizationOpportunitiesController } from './organization-opportunities.controller';
import { OpportunitiesRepository } from './ports/opportunities.repository';

@Module({
  imports: [AuthModule, OrganizationsModule, TypeOrmModule.forFeature([OpportunityEntity, OpportunityApplyClickEntity])],
  controllers: [OpportunitiesController, OrganizationOpportunitiesController],
  providers: [OpportunitiesService, { provide: OpportunitiesRepository, useClass: TypeOrmOpportunitiesRepository }],
  exports: [OpportunitiesService],
})
export class OpportunitiesModule {}
