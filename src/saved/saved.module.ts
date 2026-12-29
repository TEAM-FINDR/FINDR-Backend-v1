import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { TypeOrmSavedRepository } from '../database/repositories/typeorm-saved.repository';
import { OpportunitiesModule } from '../opportunities/opportunities.module';
import { SavedOpportunityEntity } from './entities/saved-opportunity.entity';
import { SavedRepository } from './ports/saved.repository';
import { SavedController } from './saved.controller';
import { SavedService } from './saved.service';

@Module({
  imports: [AuthModule, OpportunitiesModule, TypeOrmModule.forFeature([SavedOpportunityEntity])],
  controllers: [SavedController],
  providers: [SavedService, { provide: SavedRepository, useClass: TypeOrmSavedRepository }],
})
export class SavedModule {}
