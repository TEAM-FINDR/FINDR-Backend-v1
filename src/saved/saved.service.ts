import { Injectable } from '@nestjs/common';
import { CursorPage, CursorQueryDto, decodeCursor, nextCursorOf } from '../common/pagination';
import { OpportunitiesService } from '../opportunities/opportunities.service';
import { OpportunitySummary } from '../opportunities/opportunity-summary';
import { SavedRepository } from './ports/saved.repository';

@Injectable()
export class SavedService {
  constructor(
    private readonly saved: SavedRepository,
    private readonly opportunities: OpportunitiesService,
  ) {}

  async save(userId: string, opportunityId: string) {
    await this.opportunities.assertPublic(opportunityId);
    const { id, createdAt } = await this.saved.save(userId, opportunityId);
    return { id, status: 'CREATED' as const, createdAt };
  }

  remove(userId: string, opportunityId: string) {
    return this.saved.remove(userId, opportunityId);
  }

  async list(userId: string, { cursor, limit }: CursorQueryDto): Promise<CursorPage<{
    opportunityId: string; savedAt: Date; opportunity: OpportunitySummary | null;
  }>> {
    const [rows, total] = await Promise.all([
      this.saved.findPage(userId, limit + 1, decodeCursor(cursor)),
      this.saved.count(userId),
    ]);
    const page = rows.slice(0, limit);
    const summaries = await this.opportunities.findSummaries(page.map((row) => row.opportunityId));
    const byId = new Map(summaries.map((summary) => [summary.id, summary]));
    return {
      items: page.map(({ opportunityId, createdAt }) => ({
        opportunityId, savedAt: createdAt, opportunity: byId.get(opportunityId) ?? null,
      })),
      nextCursor: nextCursorOf(rows, limit, (row) => ({ at: row.createdAt, id: row.id })),
      total,
    };
  }
}
