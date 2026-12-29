import { Inject, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { EventOutboxRepository } from '../../events/ports/event-outbox.repository';
import { ProfileSkillEntity } from '../../profiles/entities/profile-skill.entity';
import { SkillsRepository } from '../../profiles/ports/skills.repository';
import { profileChangedEvent } from '../../profiles/profile-changed.event';
import { TypeOrmEventOutboxRepository } from './typeorm-event-outbox.repository';

@Injectable()
export class TypeOrmSkillsRepository extends SkillsRepository {
  constructor(
    private readonly dataSource: DataSource,
    @Inject(EventOutboxRepository) private readonly outbox: TypeOrmEventOutboxRepository,
  ) { super(); }

  list(userId: string) {
    return this.dataSource.getRepository(ProfileSkillEntity).find({ where: { userId }, order: { createdAt: 'DESC', id: 'DESC' } });
  }

  create(userId: string, name: string, acquiredAt: string | null) {
    return this.dataSource.transaction(async (manager) => {
      const [created] = await manager.query(
        `INSERT INTO "profile_skills" ("user_id", "name", "acquired_at")
         VALUES ($1, $2, $3)
         ON CONFLICT ("user_id", lower("name")) DO NOTHING
         RETURNING "id", "created_at" AS "createdAt"`,
        [userId, name, acquiredAt],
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
