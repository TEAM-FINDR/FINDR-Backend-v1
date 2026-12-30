import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { TypeOrmTermsRepository } from '../database/repositories/typeorm-terms.repository';
import { TermEntity } from './entities/term.entity';
import { UserTermConsentEntity } from './entities/user-term-consent.entity';
import { TermsController } from './terms.controller';
import { TermsRepository } from './ports/terms.repository';
import { TermsService } from './terms.service';

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([TermEntity, UserTermConsentEntity])],
  controllers: [TermsController],
  providers: [TermsService, { provide: TermsRepository, useClass: TypeOrmTermsRepository }],
})
export class TermsModule {}
