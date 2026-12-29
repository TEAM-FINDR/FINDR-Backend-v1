import { Inject, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { EventOutboxRepository } from '../../events/ports/event-outbox.repository';
import { ProfileExperienceEntity } from '../../profiles/entities/profile-experience.entity';
import { ExperiencesRepository, ExperienceValues } from '../../profiles/ports/experiences.repository';
import { profileChangedEvent } from '../../profiles/profile-changed.event';
import { TypeOrmEventOutboxRepository } from './typeorm-event-outbox.repository';
import { ProfileItemCursor } from '../../profiles/profile-cursor';
import { ProfileItemPage } from '../../profiles/ports/profile-item-page';

@Injectable()
export class TypeOrmExperiencesRepository extends ExperiencesRepository {
  constructor(
    private readonly dataSource: DataSource,
    @Inject(EventOutboxRepository) private readonly outbox: TypeOrmEventOutboxRepository,
  ) { super(); }

  async list(userId: string, cursor: ProfileItemCursor | null, limit: number): Promise<ProfileItemPage<ProfileExperienceEntity>> {
    const repository = this.dataSource.getRepository(ProfileExperienceEntity);
    const count = await repository.count({ where: { userId } });
    const query = repository.createQueryBuilder('item').where('item.user_id = :userId', { userId });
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

  create(userId: string, values: ExperienceValues) {
    return this.dataSource.transaction(async (manager) => {
      const repository = manager.getRepository(ProfileExperienceEntity);
      const experience = await repository.save(repository.create({ ...values, userId }));
      await this.outbox.enqueueInTransaction(manager, profileChangedEvent(userId));
      return experience;
    });
  }

  update(userId: string, id: string, changes: Partial<ExperienceValues>) {
    return this.dataSource.transaction(async (manager) => {
      // TypeORM adds updated_at = CURRENT_TIMESTAMP for the @UpdateDateColumn
      const result = await manager.createQueryBuilder().update(ProfileExperienceEntity)
        .set(changes)
        .where('id = :id AND user_id = :userId', { id, userId })
        .returning(['updatedAt'])
        .execute();
      const row = (result.raw as Array<{ updated_at: Date }>)[0];
      if (!row) return null;
      await this.outbox.enqueueInTransaction(manager, profileChangedEvent(userId));
      return row.updated_at;
    });
  }

  delete(userId: string, id: string) {
    return this.dataSource.transaction(async (manager) => {
      const { affected } = await manager.getRepository(ProfileExperienceEntity).delete({ id, userId });
      if (!affected) return false;
      await this.outbox.enqueueInTransaction(manager, profileChangedEvent(userId));
      return true;
    });
  }
}
