import { Injectable } from '@nestjs/common';
import { ApiErrorCode, ApiException } from '../common/errors/api-error';
import { decodeCursor, nextCursorOf } from '../common/pagination';
import { NotificationListQueryDto } from './dto/notifications.dto';
import { NotificationsRepository } from './ports/notifications.repository';

@Injectable()
export class NotificationsService {
  constructor(private readonly notifications: NotificationsRepository) {}

  async list(userId: string, { cursor, limit, unreadOnly }: NotificationListQueryDto) {
    const onlyUnread = unreadOnly === 'true';
    const after = decodeCursor(cursor);
    const [rows, all, unreadCount] = await Promise.all([
      this.notifications.findPage(userId, onlyUnread, limit + 1, after),
      this.notifications.count(userId, false),
      this.notifications.count(userId, true),
    ]);
    return {
      items: rows.slice(0, limit).map(({ id, type, title, body, opportunityId, readAt, createdAt }) =>
        ({ id, type, title, body, opportunityId, readAt, createdAt })),
      nextCursor: nextCursorOf(rows, limit, (row) => ({ at: row.createdAt, id: row.id })),
      total: onlyUnread ? unreadCount : all,
      unreadCount,
    };
  }

  async markRead(userId: string, id: string) {
    const readAt = await this.notifications.markRead(userId, id);
    if (!readAt) throw new ApiException(404, ApiErrorCode.RESOURCE_NOT_FOUND, '알림을 찾을 수 없습니다.');
    return { id, status: 'ACTIVE' as const, updatedAt: readAt };
  }

  async markAllRead(userId: string) {
    return { updatedCount: await this.notifications.markAllRead(userId) };
  }
}
