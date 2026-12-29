import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ApiErrorCode, ApiException } from '../common/errors/api-error';
import { CursorPage, CursorQueryDto, decodeCursor, nextCursorOf } from '../common/pagination';
import { OrganizationsService } from '../organizations/organizations.service';
import { ApplyOpportunityDto, OpportunityListQueryDto } from './dto/opportunities.dto';
import { OpportunitySummary } from './opportunity-summary';
import {
  NO_DEADLINE, OpportunitiesRepository, OpportunityFilters, OpportunitySort,
} from './ports/opportunities.repository';

const notFound = () => new ApiException(404, ApiErrorCode.RESOURCE_NOT_FOUND, '기회를 찾을 수 없습니다.');

@Injectable()
export class OpportunitiesService {
  constructor(
    private readonly opportunities: OpportunitiesRepository,
    private readonly organizations: OrganizationsService,
    private readonly config: ConfigService,
  ) {}

  list({ cursor, limit, sort, ...filters }: OpportunityListQueryDto) {
    return this.page(filters, sort, limit, cursor);
  }

  async listByOrganization(organizationId: string, { cursor, limit }: CursorQueryDto) {
    await this.organizations.get(organizationId);
    return this.page({ organizationId }, 'latest', limit, cursor);
  }

  async get(id: string) {
    const opportunity = await this.opportunities.findDetail(id);
    if (!opportunity) throw notFound();
    return opportunity;
  }

  async assertPublic(id: string): Promise<void> {
    await this.get(id);
  }

  findSummaries(ids: string[]): Promise<OpportunitySummary[]> {
    return this.opportunities.findSummaries(ids);
  }

  async share(id: string): Promise<{ url: string }> {
    await this.assertPublic(id);
    const base = this.config.getOrThrow<string>('WEB_APP_URL').replace(/\/$/, '');
    return { url: `${base}/opportunities/${id}` };
  }

  async apply(userId: string, id: string, { source }: ApplyOpportunityDto) {
    const { applyUrl } = await this.get(id);
    if (!applyUrl) throw new ApiException(404, ApiErrorCode.RESOURCE_NOT_FOUND, '지원 링크를 찾을 수 없습니다.');
    const click = await this.opportunities.recordApplyClick(userId, id, source);
    return { id: click.id, status: 'CREATED' as const, createdAt: click.createdAt, applyUrl };
  }

  private async page(
    filters: OpportunityFilters, sort: OpportunitySort, limit: number, cursor?: string,
  ): Promise<CursorPage<OpportunitySummary>> {
    const { rows, total } = await this.opportunities.list(filters, sort, limit + 1, decodeCursor(cursor));
    const nextCursor = nextCursorOf(rows, limit, (row) =>
      ({ at: sort === 'deadline' ? row.deadlineAt ?? NO_DEADLINE : row.createdAt, id: row.id }));
    return { items: rows.slice(0, limit).map(({ createdAt, ...summary }) => summary), nextCursor, total };
  }
}
