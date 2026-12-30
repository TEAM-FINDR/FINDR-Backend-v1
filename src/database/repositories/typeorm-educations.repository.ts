import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { EventOutboxRepository } from '../../events/ports/event-outbox.repository';
import { ProfileEducationEntity } from '../../profiles/entities/profile-education.entity';
import { EducationsRepository } from '../../profiles/ports/educations.repository';
import { profileChangedEvent } from '../../profiles/profile-changed.event';
import { TypeOrmEventOutboxRepository } from './typeorm-event-outbox.repository';
import { CursorKey } from '../../common/pagination';
import type { JsonValue } from '../../profiles/dto/profile-item.dto';

@Injectable()
export class TypeOrmEducationsRepository extends EducationsRepository {
  constructor(
    private readonly dataSource: DataSource,
    @InjectRepository(ProfileEducationEntity) private readonly educations: Repository<ProfileEducationEntity>,
    @Inject(EventOutboxRepository) private readonly outbox: TypeOrmEventOutboxRepository,
  ) { super(); }

  findPage(userId: string, take: number, after: CursorKey | null) {
    const query = this.educations.createQueryBuilder('education').where('education.userId = :userId', { userId });
    if (after) query.andWhere('(education.createdAt, education.id) < (:at, :id)', after);
    return query.orderBy('education.createdAt', 'DESC').addOrderBy('education.id', 'DESC').limit(take).getMany();
  }

  count(userId: string) {
    return this.educations.countBy({ userId });
  }

  create(userId: string, name: string, acquiredAt: string | null, metadata: Record<string, JsonValue>) {
    return this.dataSource.transaction(async (manager) => {
      const education = await manager.save(manager.create(ProfileEducationEntity, { userId, name, acquiredAt, metadata }));
      await this.outbox.enqueueInTransaction(manager, profileChangedEvent(userId));
      return education;
    });
  }

  delete(userId: string, id: string) {
    return this.dataSource.transaction(async (manager) => {
      const { affected } = await manager.delete(ProfileEducationEntity, { id, userId });
      if (!affected) return false;
      await this.outbox.enqueueInTransaction(manager, profileChangedEvent(userId));
      return true;
    });
  }
}
