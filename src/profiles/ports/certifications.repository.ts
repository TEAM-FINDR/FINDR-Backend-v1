import { ProfileCertificationEntity } from '../entities/profile-certification.entity';
import { ProfileItemCursor } from '../profile-cursor';
import { ProfileItemPage } from './profile-item-page';
import type { JsonValue } from '../dto/profile-item.dto';

export abstract class CertificationsRepository {
  abstract list(userId: string, cursor: ProfileItemCursor | null, limit: number): Promise<ProfileItemPage<ProfileCertificationEntity>>;
  abstract create(userId: string, name: string, acquiredAt: string | null, metadata: Record<string, JsonValue>): Promise<ProfileCertificationEntity>;
  abstract delete(userId: string, id: string): Promise<boolean>;
}
