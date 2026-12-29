import { Inject, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { EventOutboxRepository } from '../../events/ports/event-outbox.repository';
import { ProfileExperienceEntity } from '../../profiles/entities/profile-experience.entity';
import { ExperiencesRepository, ExperienceValues } from '../../profiles/ports/experiences.repository';
import { profileChangedEvent } from '../../profiles/profile-changed.event';
import { TypeOrmEventOutboxRepository } from './typeorm-event-outbox.repository';

@Injectable()
export class TypeOrmExperiencesRepository extends ExperiencesRepository {
  constructor(
    private readonly dataSource: DataSource,
    @Inject(EventOutboxRepository) private readonly outbox: TypeOrmEventOutboxRepository,
  ) { super(); }

  list(userId: string) {
    return this.dataSource.getRepository(ProfileExperienceEntity)
      .find({ where: { userId }, order: { createdAt: 'DESC', id: 'DESC' } });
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
