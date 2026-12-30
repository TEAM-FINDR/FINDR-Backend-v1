import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CursorKey } from '../../common/pagination';
import { SavedOpportunityEntity } from '../../saved/entities/saved-opportunity.entity';
import { SavedRepository } from '../../saved/ports/saved.repository';

@Injectable()
export class TypeOrmSavedRepository extends SavedRepository {
  constructor(@InjectRepository(SavedOpportunityEntity) private readonly saved: Repository<SavedOpportunityEntity>) { super(); }

  async save(userId: string, opportunityId: string) {
    // The no-op update makes RETURNING yield the existing row on conflict.
    const [row] = await this.saved.query(`
      INSERT INTO "saved_opportunities" ("user_id", "opportunity_id") VALUES ($1, $2)
      ON CONFLICT ("user_id", "opportunity_id") DO UPDATE SET "user_id" = EXCLUDED."user_id"
      RETURNING "id", "created_at" AS "createdAt"
    `, [userId, opportunityId]);
    return row as Pick<SavedOpportunityEntity, 'id' | 'createdAt'>;
  }

  async remove(userId: string, opportunityId: string) {
    await this.saved.delete({ userId, opportunityId });
  }

  findPage(userId: string, take: number, after: CursorKey | null) {
    const query = this.saved.createQueryBuilder('saved').where('saved.userId = :userId', { userId });
    if (after) query.andWhere('(saved.createdAt, saved.id) < (:at, :id)', after);
    return query.orderBy('saved.createdAt', 'DESC').addOrderBy('saved.id', 'DESC').limit(take).getMany();
  }

  count(userId: string) {
    return this.saved.countBy({ userId });
  }
}
