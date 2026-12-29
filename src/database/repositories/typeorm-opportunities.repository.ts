import { Injectable } from '@nestjs/common';
import { DataSource, SelectQueryBuilder } from 'typeorm';
import { CursorKey } from '../../common/pagination';
import { ApplySource, OpportunityApplyClickEntity } from '../../opportunities/entities/opportunity-apply-click.entity';
import { OpportunityEntity } from '../../opportunities/entities/opportunity.entity';
import {
  NO_DEADLINE, OpportunitiesRepository, OpportunityFilters, OpportunitySort,
} from '../../opportunities/ports/opportunities.repository';

// Must match the expression index in the migration.
const DEADLINE = `COALESCE(opportunity.deadlineAt, '${NO_DEADLINE.toISOString()}'::timestamptz)`;

@Injectable()
export class TypeOrmOpportunitiesRepository extends OpportunitiesRepository {
  constructor(private readonly dataSource: DataSource) { super(); }

  async list({ query, category, region, format, organizationId }: OpportunityFilters, sort: OpportunitySort, take: number, after: CursorKey | null) {
    const builder = this.published();
    if (query) {
      builder.andWhere('(opportunity.title ILIKE :query OR organization.name ILIKE :query)',
        { query: `%${query.replace(/[\\%_]/g, '\\$&')}%` });
    }
    for (const [key, value] of Object.entries({ category, region, format, organizationId })) {
      if (value !== undefined) builder.andWhere(`opportunity.${key} = :${key}`, { [key]: value });
    }
    if (sort === 'deadline') builder.andWhere('(opportunity.deadlineAt IS NULL OR opportunity.deadlineAt > now())');
    const total = await builder.getCount();

    const [column, direction, operator] = sort === 'deadline'
      ? [DEADLINE, 'ASC', '>'] as const
      : ['opportunity.createdAt', 'DESC', '<'] as const;
    if (after) builder.andWhere(`(${column}, opportunity.id) ${operator} (:at, :id)`, { ...after });
    const rows = await this.fetch(builder.orderBy(column, direction).addOrderBy('opportunity.id', direction).limit(take));
    return { rows: rows.map(({ entity, summary }) => ({ ...summary, createdAt: entity.createdAt })), total };
  }

  async findDetail(id: string) {
    const [row] = await this.fetch(this.published().andWhere('opportunity.id = :id', { id }));
    if (!row) return null;
    const { target, benefits, recruitStartsAt, activityStartsOn, activityEndsOn, applyUrl } = row.entity;
    return { ...row.summary, target, benefits, recruitStartsAt, activityStartsOn, activityEndsOn, applyUrl };
  }

  async findSummaries(ids: string[]) {
    if (!ids.length) return [];
    return (await this.fetch(this.published().andWhere('opportunity.id IN (:...ids)', { ids }))).map(({ summary }) => summary);
  }

  recordApplyClick(userId: string, opportunityId: string, source: ApplySource) {
    const repository = this.dataSource.getRepository(OpportunityApplyClickEntity);
    return repository.save(repository.create({ userId, opportunityId, source }));
  }

  private published() {
    return this.dataSource.getRepository(OpportunityEntity).createQueryBuilder('opportunity')
      .innerJoin('organizations', 'organization', 'organization.id = opportunity.organization_id')
      .addSelect('organization.name', 'organization_name')
      .where('opportunity.isPublic = true');
  }

  private async fetch(builder: SelectQueryBuilder<OpportunityEntity>) {
    // one organization per opportunity, so raw rows and entities line up
    const { entities, raw } = await builder.getRawAndEntities<{ organization_name: string }>();
    return entities.map((entity, index) => {
      const { id, title, organizationId, category, region, format, deadlineAt } = entity;
      const organization = { id: organizationId, name: raw[index].organization_name };
      return { entity, summary: { id, title, organization, category, region, format, deadlineAt } };
    });
  }
}
