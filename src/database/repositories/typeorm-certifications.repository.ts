import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { EventOutboxRepository } from '../../events/ports/event-outbox.repository';
import { ProfileCertificationEntity } from '../../profiles/entities/profile-certification.entity';
import { CertificationsRepository } from '../../profiles/ports/certifications.repository';
import { profileChangedEvent } from '../../profiles/profile-changed.event';
import { TypeOrmEventOutboxRepository } from './typeorm-event-outbox.repository';
import { ProfileItemCursor } from '../../profiles/profile-cursor';
import { ProfileItemPage } from '../../profiles/ports/profile-item-page';
import type { JsonValue } from '../../profiles/dto/profile-item.dto';

@Injectable()
export class TypeOrmCertificationsRepository extends CertificationsRepository {
  constructor(
    private readonly dataSource: DataSource,
    @InjectRepository(ProfileCertificationEntity) private readonly certifications: Repository<ProfileCertificationEntity>,
    @Inject(EventOutboxRepository) private readonly outbox: TypeOrmEventOutboxRepository,
  ) { super(); }

  async list(userId: string, cursor: ProfileItemCursor | null, limit: number): Promise<ProfileItemPage<ProfileCertificationEntity>> {
    const count = await this.certifications.count({ where: { userId } });
    const query = this.certifications.createQueryBuilder('item').where('item.user_id = :userId', { userId });
    if (cursor) {
      query.andWhere('(item.created_at < CAST(:createdAt AS timestamptz) OR (item.created_at = CAST(:createdAt AS timestamptz) AND item.id < :id))', cursor);
    }
    const { entities, raw } = await query.addSelect('item.created_at::text', 'cursor_created_at')
      .orderBy('item.created_at', 'DESC').addOrderBy('item.id', 'DESC').take(limit + 1).getRawAndEntities();
    const items = entities.slice(0, limit);
    const nextCursor = entities.length > limit && items.length > 0
      ? { createdAt: raw[limit - 1].cursor_created_at as string, id: items[items.length - 1].id }
      : null;
    return { items, nextCursor, total: count };
  }

  create(userId: string, name: string, acquiredAt: string | null, metadata: Record<string, JsonValue>) {
    return this.dataSource.transaction(async (manager) => {
      const certification = await manager.save(manager.create(ProfileCertificationEntity, { userId, name, acquiredAt, metadata }));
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
