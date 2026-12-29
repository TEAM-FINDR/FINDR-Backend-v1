import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { TypeOrmCertificationsRepository } from '../database/repositories/typeorm-certifications.repository';
import { TypeOrmExperiencesRepository } from '../database/repositories/typeorm-experiences.repository';
import { TypeOrmSkillsRepository } from '../database/repositories/typeorm-skills.repository';
import { EventsModule } from '../events/events.module';
import { CertificationsController } from './certifications.controller';
import { CertificationsService } from './certifications.service';
import { ProfileCertificationEntity } from './entities/profile-certification.entity';
import { ProfileExperienceEntity } from './entities/profile-experience.entity';
import { ProfileSkillEntity } from './entities/profile-skill.entity';
import { ExperiencesController } from './experiences.controller';
import { ExperiencesService } from './experiences.service';
import { CertificationsRepository } from './ports/certifications.repository';
import { ExperiencesRepository } from './ports/experiences.repository';
import { SkillsRepository } from './ports/skills.repository';
import { SkillsController } from './skills.controller';
import { SkillsService } from './skills.service';

@Module({
  imports: [
    AuthModule,
    EventsModule,
    TypeOrmModule.forFeature([ProfileSkillEntity, ProfileCertificationEntity, ProfileExperienceEntity]),
  ],
  controllers: [SkillsController, CertificationsController, ExperiencesController],
  providers: [
    SkillsService,
    CertificationsService,
    ExperiencesService,
    { provide: SkillsRepository, useClass: TypeOrmSkillsRepository },
    { provide: CertificationsRepository, useClass: TypeOrmCertificationsRepository },
    { provide: ExperiencesRepository, useClass: TypeOrmExperiencesRepository },
  ],
})
export class ProfilesModule {}
