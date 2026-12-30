import { CursorKey } from '../../common/pagination';
import { NotificationEntity } from '../entities/notification.entity';

export abstract class NotificationsRepository {
  abstract findPage(userId: string, unreadOnly: boolean, take: number, after: CursorKey | null): Promise<NotificationEntity[]>;
  abstract count(userId: string, unreadOnly: boolean): Promise<number>;
  /** Keeps the first read time. Null when the user has no such notification. */
  abstract markRead(userId: string, id: string): Promise<Date | null>;
  /** Returns how many rows changed from unread to read. */
  abstract markAllRead(userId: string): Promise<number>;
}
