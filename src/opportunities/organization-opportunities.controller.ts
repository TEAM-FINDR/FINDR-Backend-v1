import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { IdParamDto } from '../common/dto/id-param.dto';
import { CursorQueryDto } from '../common/pagination';
import { OpportunitiesService } from './opportunities.service';

@ApiTags('기관')
@Controller('organizations/:id/opportunities')
export class OrganizationOpportunitiesController {
  constructor(private readonly opportunities: OpportunitiesService) {}

  @Get()
  @ApiOperation({ summary: '기관별 기회 목록 조회' })
  list(@Param() { id }: IdParamDto, @Query() query: CursorQueryDto) {
    return this.opportunities.listByOrganization(id, query);
  }
}
