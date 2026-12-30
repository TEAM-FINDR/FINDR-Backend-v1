import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { TypeOrmCertificationsRepository } from '../database/repositories/typeorm-certifications.repository';
import { TypeOrmEducationsRepository } from '../database/repositories/typeorm-educations.repository';
import { TypeOrmExperiencesRepository } from '../database/repositories/typeorm-experiences.repository';
import { TypeOrmProfileRepository } from '../database/repositories/typeorm-profile.repository';
import { TypeOrmSkillsRepository } from '../database/repositories/typeorm-skills.repository';
import { EventsModule } from '../events/events.module';
import { CertificationsController } from './certifications.controller';
import { CertificationsService } from './certifications.service';
import { EducationsController } from './educations.controller';
import { EducationsService } from './educations.service';
import { ProfileCertificationEntity } from './entities/profile-certification.entity';
import { ProfileEducationEntity } from './entities/profile-education.entity';
import { ProfileExperienceEntity } from './entities/profile-experience.entity';
import { ProfileSkillEntity } from './entities/profile-skill.entity';
import { ProfileEntity } from './entities/profile.entity';
import { ExperiencesController } from './experiences.controller';
import { ExperiencesService } from './experiences.service';
import { CertificationsRepository } from './ports/certifications.repository';
import { EducationsRepository } from './ports/educations.repository';
import { ExperiencesRepository } from './ports/experiences.repository';
import { ProfileRepository } from './ports/profile.repository';
import { SkillsRepository } from './ports/skills.repository';
import { ProfileController } from './profile.controller';
import { ProfileService } from './profile.service';
import { SkillsController } from './skills.controller';
import { SkillsService } from './skills.service';

@Module({
  imports: [
    AuthModule,
    EventsModule,
    TypeOrmModule.forFeature([ProfileEntity, ProfileSkillEntity, ProfileCertificationEntity, ProfileExperienceEntity, ProfileEducationEntity]),
  ],
  controllers: [ProfileController, SkillsController, CertificationsController, ExperiencesController, EducationsController],
  providers: [
    ProfileService,
    SkillsService,
    CertificationsService,
    ExperiencesService,
    EducationsService,
    { provide: ProfileRepository, useClass: TypeOrmProfileRepository },
    { provide: SkillsRepository, useClass: TypeOrmSkillsRepository },
    { provide: CertificationsRepository, useClass: TypeOrmCertificationsRepository },
    { provide: ExperiencesRepository, useClass: TypeOrmExperiencesRepository },
    { provide: EducationsRepository, useClass: TypeOrmEducationsRepository },
  ],
  exports: [ProfileService],
})
export class ProfilesModule {}
