import { ProfileSkillEntity } from '../entities/profile-skill.entity';
import { ProfileItemCursor } from '../profile-cursor';
import { ProfileItemPage } from './profile-item-page';

export abstract class SkillsRepository {
  abstract list(userId: string, cursor: ProfileItemCursor | null, limit: number): Promise<ProfileItemPage<ProfileSkillEntity>>;
  /** null when the user already has a skill with this name, ignoring case. */
  abstract create(userId: string, name: string, acquiredAt: string | null): Promise<Pick<ProfileSkillEntity, 'id' | 'createdAt'> | null>;
  abstract delete(userId: string, id: string): Promise<boolean>;
}
