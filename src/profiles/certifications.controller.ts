import { Body, Controller, Delete, Get, HttpCode, Param, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { AccessTokenGuard } from '../auth/auth.guard';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { IdParamDto } from '../common/dto/id-param.dto';
import { CertificationsService } from './certifications.service';
import { ProfileItemDto } from './dto/profile-item.dto';
import { ProfileListQueryDto } from './dto/profile-list-query.dto';

@ApiTags('프로필')
@ApiBearerAuth('access-token')
@UseGuards(AccessTokenGuard)
@Controller('profile/certifications')
export class CertificationsController {
  constructor(private readonly certifications: CertificationsService) {}

  @Get()
  @ApiOperation({ summary: '보유 자격증 목록 조회' })
  @ApiQuery({ name: 'cursor', required: false, type: String, description: 'Opaque cursor from the previous response.' })
  @ApiQuery({ name: 'limit', required: false, type: Number, minimum: 1, maximum: 100, default: 20 })
  list(@CurrentUser() user: AuthUser, @Query() query: ProfileListQueryDto) { return this.certifications.list(user.userId, query); }

  @Post()
  @ApiOperation({ summary: '자격증 추가' })
  create(@CurrentUser() user: AuthUser, @Body() input: ProfileItemDto) { return this.certifications.create(user.userId, input); }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: '자격증 삭제' })
  remove(@CurrentUser() user: AuthUser, @Param() { id }: IdParamDto) { return this.certifications.remove(user.userId, id); }
}
