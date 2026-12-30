import { ProfileSkillEntity } from '../entities/profile-skill.entity';
import { ProfileItemCursor } from '../profile-cursor';
import { ProfileItemPage } from './profile-item-page';
import type { JsonValue } from '../dto/profile-item.dto';

export abstract class SkillsRepository {
  abstract list(userId: string, cursor: ProfileItemCursor | null, limit: number): Promise<ProfileItemPage<ProfileSkillEntity>>;
  /** null when the user already has a skill with this name, ignoring case. */
  abstract create(userId: string, name: string, acquiredAt: string | null, metadata: Record<string, JsonValue>): Promise<Pick<ProfileSkillEntity, 'id' | 'createdAt'> | null>;
  abstract delete(userId: string, id: string): Promise<boolean>;
}
