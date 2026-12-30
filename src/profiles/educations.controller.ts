import { Body, Controller, Delete, Get, HttpCode, Param, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { AccessTokenGuard } from '../auth/auth.guard';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { IdParamDto } from '../common/dto/id-param.dto';
import { CursorQueryDto } from '../common/pagination';
import { EducationsService } from './educations.service';
import { ProfileItemDto } from './dto/profile-item.dto';

@ApiTags('프로필')
@ApiBearerAuth('access-token')
@UseGuards(AccessTokenGuard)
@Controller('profile/educations')
export class EducationsController {
  constructor(private readonly educations: EducationsService) {}

  @Get()
  @ApiOperation({ summary: '학력 목록 조회' })
  @ApiQuery({ name: 'cursor', required: false, type: String, description: 'Opaque cursor from the previous response.' })
  @ApiQuery({ name: 'limit', required: false, type: Number, minimum: 1, maximum: 100, default: 20 })
  list(@CurrentUser() user: AuthUser, @Query() query: CursorQueryDto) { return this.educations.list(user.userId, query); }

  @Post()
  @ApiOperation({ summary: '학력 추가' })
  create(@CurrentUser() user: AuthUser, @Body() input: ProfileItemDto) { return this.educations.create(user.userId, input); }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: '학력 삭제' })
  remove(@CurrentUser() user: AuthUser, @Param() { id }: IdParamDto) { return this.educations.remove(user.userId, id); }
}
