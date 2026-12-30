import { ProfileEducationEntity } from '../entities/profile-education.entity';
import { CursorKey } from '../../common/pagination';

export abstract class EducationsRepository {
  abstract findPage(userId: string, take: number, after: CursorKey | null): Promise<ProfileEducationEntity[]>;
  abstract count(userId: string): Promise<number>;
  abstract create(userId: string, name: string, acquiredAt: string | null): Promise<ProfileEducationEntity>;
  abstract delete(userId: string, id: string): Promise<boolean>;
}
