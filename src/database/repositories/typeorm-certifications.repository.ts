import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { EventOutboxRepository } from '../../events/ports/event-outbox.repository';
import { ProfileCertificationEntity } from '../../profiles/entities/profile-certification.entity';
import { CertificationsRepository } from '../../profiles/ports/certifications.repository';
import { profileChangedEvent } from '../../profiles/profile-changed.event';
import { TypeOrmEventOutboxRepository } from './typeorm-event-outbox.repository';

@Injectable()
export class TypeOrmCertificationsRepository extends CertificationsRepository {
  constructor(
    private readonly dataSource: DataSource,
    @InjectRepository(ProfileCertificationEntity) private readonly certifications: Repository<ProfileCertificationEntity>,
    @Inject(EventOutboxRepository) private readonly outbox: TypeOrmEventOutboxRepository,
  ) { super(); }

  findByUserId(userId: string) {
    return this.certifications.find({ where: { userId }, order: { createdAt: 'DESC', id: 'DESC' } });
  }

  create(userId: string, name: string, acquiredAt: string | null) {
    return this.dataSource.transaction(async (manager) => {
      const certification = await manager.save(manager.create(ProfileCertificationEntity, { userId, name, acquiredAt }));
      await this.outbox.enqueueInTransaction(manager, profileChangedEvent(userId));
      return certification;
    });
  }

  delete(userId: string, id: string) {
    return this.dataSource.transaction(async (manager) => {
      const { affected } = await manager.delete(ProfileCertificationEntity, { id, userId });
      if (!affected) return false;
      await this.outbox.enqueueInTransaction(manager, profileChangedEvent(userId));
      return true;
    });
  }
}
