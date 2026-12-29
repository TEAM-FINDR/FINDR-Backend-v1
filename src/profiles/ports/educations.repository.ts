import { ProfileEducationEntity } from '../entities/profile-education.entity';

export abstract class EducationsRepository {
  abstract findByUserId(userId: string): Promise<ProfileEducationEntity[]>;
  abstract create(userId: string, name: string, acquiredAt: string | null): Promise<ProfileEducationEntity>;
  abstract delete(userId: string, id: string): Promise<boolean>;
}
