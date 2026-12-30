import { Body, Controller, Get, HttpCode, Param, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AccessTokenGuard } from '../auth/auth.guard';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { IdParamDto } from '../common/dto/id-param.dto';
import { ApplyOpportunityDto, OpportunityListQueryDto } from './dto/opportunities.dto';
import { OpportunitiesService } from './opportunities.service';

@ApiTags('기회')
@Controller('opportunities')
export class OpportunitiesController {
  constructor(private readonly opportunities: OpportunitiesService) {}

  @Get()
  @ApiOperation({ summary: '기회 검색' })
  list(@Query() query: OpportunityListQueryDto) { return this.opportunities.list(query); }

  @Get(':id')
  @ApiOperation({ summary: '기회 상세 조회' })
  get(@Param() { id }: IdParamDto) { return this.opportunities.get(id); }

  @Get(':id/share')
  @ApiOperation({ summary: '기회 공유 링크 조회' })
  share(@Param() { id }: IdParamDto) { return this.opportunities.share(id); }

  @Post(':id/apply')
  @HttpCode(200)
  @UseGuards(AccessTokenGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: '기회 지원 링크 이동 기록' })
  apply(@CurrentUser() user: AuthUser, @Param() { id }: IdParamDto, @Body() input: ApplyOpportunityDto) {
    return this.opportunities.apply(user.userId, id, input);
  }
}
