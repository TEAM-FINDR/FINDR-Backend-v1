import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { AccessTokenGuard } from '../auth/auth.guard';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { IdParamDto } from '../common/dto/id-param.dto';
import { ProfileItemDto } from './dto/profile-item.dto';
import { ProfileListQueryDto } from './dto/profile-list-query.dto';
import { ExperiencesService } from './experiences.service';

@ApiTags('프로필')
@ApiBearerAuth('access-token')
@UseGuards(AccessTokenGuard)
@Controller('profile/experiences')
export class ExperiencesController {
  constructor(private readonly experiences: ExperiencesService) {}

  @Get()
  @ApiOperation({ summary: '경험 이력 조회' })
  @ApiQuery({ name: 'cursor', required: false, type: String, description: 'Opaque cursor from the previous response.' })
  @ApiQuery({ name: 'limit', required: false, type: Number, minimum: 1, maximum: 100, default: 20 })
  list(@CurrentUser() user: AuthUser, @Query() query: ProfileListQueryDto) { return this.experiences.list(user.userId, query); }

  @Post()
  @ApiOperation({ summary: '경험 이력 등록' })
  create(@CurrentUser() user: AuthUser, @Body() input: ProfileItemDto) {
    return this.experiences.create(user.userId, input);
  }

  @Patch(':id')
  @ApiOperation({ summary: '경험 이력 수정' })
  update(@CurrentUser() user: AuthUser, @Param() { id }: IdParamDto, @Body() input: ProfileItemDto) {
    return this.experiences.update(user.userId, id, input);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: '경험 이력 삭제' })
  delete(@CurrentUser() user: AuthUser, @Param() { id }: IdParamDto) {
    return this.experiences.delete(user.userId, id);
  }
}
