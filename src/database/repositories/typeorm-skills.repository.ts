import { Inject, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { EventOutboxRepository } from '../../events/ports/event-outbox.repository';
import { ProfileSkillEntity } from '../../profiles/entities/profile-skill.entity';
import { SkillsRepository } from '../../profiles/ports/skills.repository';
import { profileChangedEvent } from '../../profiles/profile-changed.event';
import { TypeOrmEventOutboxRepository } from './typeorm-event-outbox.repository';
import { ProfileItemCursor } from '../../profiles/profile-cursor';
import { ProfileItemPage } from '../../profiles/ports/profile-item-page';
import type { JsonValue } from '../../profiles/dto/profile-item.dto';

@Injectable()
export class TypeOrmSkillsRepository extends SkillsRepository {
  constructor(
    private readonly dataSource: DataSource,
    @Inject(EventOutboxRepository) private readonly outbox: TypeOrmEventOutboxRepository,
  ) { super(); }

  async list(userId: string, cursor: ProfileItemCursor | null, limit: number): Promise<ProfileItemPage<ProfileSkillEntity>> {
    const repository = this.dataSource.getRepository(ProfileSkillEntity);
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

  create(userId: string, name: string, acquiredAt: string | null, metadata: Record<string, JsonValue>) {
    return this.dataSource.transaction(async (manager) => {
      const [created] = await manager.query(
        `INSERT INTO "profile_skills" ("user_id", "name", "acquired_at", "metadata")
         VALUES ($1, $2, $3, $4::jsonb)
         ON CONFLICT ("user_id", lower("name")) DO NOTHING
         RETURNING "id", "created_at" AS "createdAt"`,
        [userId, name, acquiredAt, JSON.stringify(metadata)],
      ) as Array<Pick<ProfileSkillEntity, 'id' | 'createdAt'>>;
      if (!created) return null;
      await this.outbox.enqueueInTransaction(manager, profileChangedEvent(userId));
      return created;
    });
  }

  delete(userId: string, id: string) {
    return this.dataSource.transaction(async (manager) => {
      const { affected } = await manager.delete(ProfileSkillEntity, { id, userId });
      if (!affected) return false;
      await this.outbox.enqueueInTransaction(manager, profileChangedEvent(userId));
      return true;
    });
  }
}
