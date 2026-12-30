import { CursorKey } from '../../common/pagination';
import { ApplySource } from '../entities/opportunity-apply-click.entity';
import { OpportunityEntity } from '../entities/opportunity.entity';
import { OpportunitySummary } from '../opportunity-summary';

export type OpportunitySort = 'latest' | 'deadline';

export interface OpportunityFilters {
  query?: string;
  category?: string;
  region?: string;
  format?: string;
  organizationId?: string;
}

export type OpportunityRow = OpportunitySummary & { createdAt: Date };

export type OpportunityDetail = OpportunitySummary &
  Pick<OpportunityEntity, 'target' | 'benefits' | 'recruitStartsAt' | 'activityStartsOn' | 'activityEndsOn' | 'applyUrl'>;

/** The deadline ordering treats a missing deadline as this instant. */
export const NO_DEADLINE = new Date('9999-12-31T00:00:00Z');

/** Every read sees public opportunities only. */
export abstract class OpportunitiesRepository {
  /** 'deadline' also excludes closed ones. `total` ignores the cursor. */
  abstract list(filters: OpportunityFilters, sort: OpportunitySort, take: number, after: CursorKey | null):
    Promise<{ rows: OpportunityRow[]; total: number }>;
  abstract findDetail(id: string): Promise<OpportunityDetail | null>;
  abstract findSummaries(ids: string[]): Promise<OpportunitySummary[]>;
  abstract recordApplyClick(userId: string, opportunityId: string, source: ApplySource): Promise<{ id: string; createdAt: Date }>;
}
