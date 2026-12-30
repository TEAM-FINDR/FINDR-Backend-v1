import 'dotenv/config';
import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { AuthChallengeEntity } from '../auth/entities/auth-challenge.entity';
import { AuthIdentityEntity } from '../auth/entities/auth-identity.entity';
import { AuthSessionEntity } from '../auth/entities/auth-session.entity';
import { UserEntity } from '../auth/entities/user.entity';
import { CreateAuthTables1700000000000 } from './migrations/1700000000000-CreateAuthTables';
import { DomainEventEntity } from '../events/entities/domain-event.entity';
import { CreateDomainEventOutbox1793817418067 } from './migrations/1793817418067-CreateDomainEventOutbox';
import { DeviceEntity } from '../devices/entities/device.entity';
import { CreateDevices1798500000001 } from './migrations/1798500000001-CreateDevices';
import { ProfileSkillEntity } from '../profiles/entities/profile-skill.entity';
import { CreateProfileSkills1798500000002 } from './migrations/1798500000002-CreateProfileSkills';
import { ProfileCertificationEntity } from '../profiles/entities/profile-certification.entity';
import { CreateProfileCertifications1798500000003 } from './migrations/1798500000003-CreateProfileCertifications';
import { ProfileExperienceEntity } from '../profiles/entities/profile-experience.entity';
import { CreateProfileExperiences1798500000004 } from './migrations/1798500000004-CreateProfileExperiences';
import { ProfileEducationEntity } from '../profiles/entities/profile-education.entity';
import { ProfileEntity } from '../profiles/entities/profile.entity';
import { NotificationEntity } from '../notifications/entities/notification.entity';
import { OrganizationEntity } from '../organizations/entities/organization.entity';
import { OpportunityEntity } from '../opportunities/entities/opportunity.entity';
import { OpportunityApplyClickEntity } from '../opportunities/entities/opportunity-apply-click.entity';
import { SavedOpportunityEntity } from '../saved/entities/saved-opportunity.entity';
import { AddProfileListCursorIndexes1798500000005 } from './migrations/1798500000005-AddProfileListCursorIndexes';
import { CreateProfileEducations1798500000006 } from './migrations/1798500000006-CreateProfileEducations';
import { CreateProfiles1798500000007 } from './migrations/1798500000007-CreateProfiles';
import { CreateNotifications1798500000008 } from './migrations/1798500000008-CreateNotifications';
import { CreateOpportunities1798500000009 } from './migrations/1798500000009-CreateOpportunities';
import { CreateSavedOpportunities1798500000010 } from './migrations/1798500000010-CreateSavedOpportunities';
import { TermEntity } from '../terms/entities/term.entity';
import { UserTermConsentEntity } from '../terms/entities/user-term-consent.entity';
import { CreateTermsAndConsents1798500000011 } from './migrations/1798500000011-CreateTermsAndConsents';

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('DATABASE_URL must be set before running migrations.');
}

export default new DataSource({
  type: 'postgres',
  url: databaseUrl,
  entities: [
    UserEntity, AuthIdentityEntity, AuthSessionEntity, AuthChallengeEntity, DomainEventEntity,
    DeviceEntity, ProfileSkillEntity, ProfileCertificationEntity, ProfileExperienceEntity,
    ProfileEducationEntity, ProfileEntity, NotificationEntity, OrganizationEntity, OpportunityEntity, OpportunityApplyClickEntity, SavedOpportunityEntity,
    TermEntity, UserTermConsentEntity,
  ],
  migrations: [
    CreateAuthTables1700000000000, CreateDomainEventOutbox1793817418067,
    CreateDevices1798500000001,
    CreateProfileSkills1798500000002,
    CreateProfileCertifications1798500000003,
    CreateProfileExperiences1798500000004,
    AddProfileListCursorIndexes1798500000005,
    CreateProfileEducations1798500000006,
    CreateProfiles1798500000007,
    CreateNotifications1798500000008,
    CreateOpportunities1798500000009,
    CreateSavedOpportunities1798500000010,
    CreateTermsAndConsents1798500000011,
  ],
  synchronize: false,
});
