import { ProfileExperienceEntity } from '../entities/profile-experience.entity';

export type ExperienceValues = Pick<ProfileExperienceEntity, 'name' | 'acquiredAt'>;

export abstract class ExperiencesRepository {
  abstract list(userId: string): Promise<ProfileExperienceEntity[]>;
  abstract create(userId: string, values: ExperienceValues): Promise<ProfileExperienceEntity>;
  /** Resolves to the new updated_at, or null when the user has no such row. */
  abstract update(userId: string, id: string, changes: Partial<ExperienceValues>): Promise<Date | null>;
  abstract delete(userId: string, id: string): Promise<boolean>;
}
