import { Body, Controller, Get, HttpCode, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AccessTokenGuard } from '../auth/auth.guard';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { IdParamDto } from '../common/dto/id-param.dto';
import { MarkReadDto, NotificationListQueryDto } from './dto/notifications.dto';
import { NotificationsService } from './notifications.service';

@ApiTags('알림')
@ApiBearerAuth('access-token')
@UseGuards(AccessTokenGuard)
@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notifications: NotificationsService) {}

  @Get()
  @ApiOperation({ summary: '알림 목록 조회' })
  list(@CurrentUser() user: AuthUser, @Query() query: NotificationListQueryDto) {
    return this.notifications.list(user.userId, query);
  }

  @Patch(':id/read')
  @ApiOperation({ summary: '알림 읽음 처리' })
  markRead(@CurrentUser() user: AuthUser, @Param() { id }: IdParamDto, @Body() _input: MarkReadDto) {
    return this.notifications.markRead(user.userId, id);
  }

  @Post('read-all')
  @HttpCode(200)
  @ApiOperation({ summary: '알림 모두 읽음 처리' })
  markAllRead(@CurrentUser() user: AuthUser, @Body() _input: MarkReadDto) {
    return this.notifications.markAllRead(user.userId);
  }
}
