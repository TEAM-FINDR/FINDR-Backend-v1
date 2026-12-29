import { ProfileCertificationEntity } from '../entities/profile-certification.entity';

export abstract class CertificationsRepository {
  abstract findByUserId(userId: string): Promise<ProfileCertificationEntity[]>;
  abstract create(userId: string, name: string, acquiredAt: string | null): Promise<ProfileCertificationEntity>;
  abstract delete(userId: string, id: string): Promise<boolean>;
}
