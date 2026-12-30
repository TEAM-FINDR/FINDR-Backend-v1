import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { EventOutboxRepository } from '../../events/ports/event-outbox.repository';
import { UpdateProfileDto } from '../../profiles/dto/update-profile.dto';
import { ProfileEntity } from '../../profiles/entities/profile.entity';
import { ProfileRepository } from '../../profiles/ports/profile.repository';
import { profileChangedEvent } from '../../profiles/profile-changed.event';
import { TypeOrmEventOutboxRepository } from './typeorm-event-outbox.repository';

const COLUMNS = { birthYear: 'birth_year', region: 'region', status: 'status', interests: 'interests' } as const;

@Injectable()
export class TypeOrmProfileRepository extends ProfileRepository {
  constructor(
    private readonly dataSource: DataSource,
    @InjectRepository(ProfileEntity) private readonly profiles: Repository<ProfileEntity>,
    @Inject(EventOutboxRepository) private readonly outbox: TypeOrmEventOutboxRepository,
  ) { super(); }

  findByUserId(userId: string) {
    return this.profiles.findOneBy({ userId });
  }

  upsert(userId: string, changes: UpdateProfileDto) {
    const keys = (Object.keys(COLUMNS) as (keyof typeof COLUMNS)[]).filter((key) => changes[key] !== undefined);
    const columns = keys.map((key) => `"${COLUMNS[key]}"`);
    return this.dataSource.transaction(async (manager) => {
      // clock_timestamp: read after any row lock wait, unlike now()
      const [row] = await manager.query(
        `INSERT INTO "profiles" (${['"user_id"', ...columns].join(', ')})
         VALUES (${['user_id', ...keys].map((_, i) => `$${i + 1}`).join(', ')})
         ON CONFLICT ("user_id") DO UPDATE SET ${[...columns.map((c) => `${c} = EXCLUDED.${c}`), '"updated_at" = clock_timestamp()'].join(', ')}
         RETURNING "updated_at"`,
        [userId, ...keys.map((key) => changes[key])],
      );
      await this.outbox.enqueueInTransaction(manager, profileChangedEvent(userId));
      return row.updated_at as Date;
    });
  }
}
