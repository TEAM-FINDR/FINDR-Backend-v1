import { Body, Controller, Delete, Get, HttpCode, Param, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { AccessTokenGuard } from '../auth/auth.guard';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { IdParamDto } from '../common/dto/id-param.dto';
import { ProfileItemDto } from './dto/profile-item.dto';
import { ProfileListQueryDto } from './dto/profile-list-query.dto';
import { SkillsService } from './skills.service';

@ApiTags('프로필')
@ApiBearerAuth('access-token')
@UseGuards(AccessTokenGuard)
@Controller('profile/skills')
export class SkillsController {
  constructor(private readonly skills: SkillsService) {}

  @Get()
  @ApiOperation({ summary: '내 역량 목록 조회' })
  @ApiQuery({ name: 'cursor', required: false, type: String, description: 'Opaque cursor from the previous response.' })
  @ApiQuery({ name: 'limit', required: false, type: Number, minimum: 1, maximum: 100, default: 20 })
  list(@CurrentUser() user: AuthUser, @Query() query: ProfileListQueryDto) { return this.skills.list(user.userId, query); }

  @Post()
  @ApiOperation({ summary: '역량 등록' })
  create(@CurrentUser() user: AuthUser, @Body() input: ProfileItemDto) { return this.skills.create(user.userId, input); }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: '역량 삭제' })
  delete(@CurrentUser() user: AuthUser, @Param() { id }: IdParamDto) { return this.skills.delete(user.userId, id); }
}
