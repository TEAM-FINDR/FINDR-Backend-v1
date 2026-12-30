import { Controller, Delete, Get, HttpCode, Param, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AccessTokenGuard } from '../auth/auth.guard';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { CursorQueryDto } from '../common/pagination';
import { OpportunityIdParamDto } from './dto/saved.dto';
import { SavedService } from './saved.service';

@ApiTags('저장')
@ApiBearerAuth('access-token')
@UseGuards(AccessTokenGuard)
@Controller('saved')
export class SavedController {
  constructor(private readonly saved: SavedService) {}

  @Post(':opportunityId')
  @HttpCode(200)
  @ApiOperation({ summary: '기회 저장' })
  save(@CurrentUser() user: AuthUser, @Param() { opportunityId }: OpportunityIdParamDto) {
    return this.saved.save(user.userId, opportunityId);
  }

  @Delete(':opportunityId')
  @HttpCode(204)
  @ApiOperation({ summary: '기회 저장 해제' })
  remove(@CurrentUser() user: AuthUser, @Param() { opportunityId }: OpportunityIdParamDto) {
    return this.saved.remove(user.userId, opportunityId);
  }

  @Get()
  @ApiOperation({ summary: '저장한 기회 목록' })
  list(@CurrentUser() user: AuthUser, @Query() query: CursorQueryDto) {
    return this.saved.list(user.userId, query);
  }
}
