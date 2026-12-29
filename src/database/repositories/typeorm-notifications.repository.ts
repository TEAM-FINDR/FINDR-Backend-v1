import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { CursorKey } from '../../common/pagination';
import { NotificationEntity } from '../../notifications/entities/notification.entity';
import { NotificationsRepository } from '../../notifications/ports/notifications.repository';

@Injectable()
export class TypeOrmNotificationsRepository extends NotificationsRepository {
  constructor(@InjectRepository(NotificationEntity) private readonly notifications: Repository<NotificationEntity>) { super(); }

  findPage(userId: string, unreadOnly: boolean, take: number, after: CursorKey | null) {
    const query = this.notifications.createQueryBuilder('n').where('n.userId = :userId', { userId });
    if (unreadOnly) query.andWhere('n.readAt IS NULL');
    if (after) query.andWhere('(n.createdAt, n.id) < (:at, :id)', after);
    return query.orderBy('n.createdAt', 'DESC').addOrderBy('n.id', 'DESC').limit(take).getMany();
  }

  count(userId: string, unreadOnly: boolean) {
    return this.notifications.countBy({ userId, ...(unreadOnly && { readAt: IsNull() }) });
  }

  async markRead(userId: string, id: string) {
    // TypeORM returns [rows, rowCount] for a raw UPDATE on postgres.
    const [rows] = await this.notifications.query(`
      UPDATE "notifications" SET "read_at" = COALESCE("read_at", now())
      WHERE "id" = $1 AND "user_id" = $2
      RETURNING "read_at" AS "readAt"
    `, [id, userId]);
    return (rows[0]?.readAt as Date | undefined) ?? null;
  }

  async markAllRead(userId: string) {
    const { affected } = await this.notifications.update({ userId, readAt: IsNull() }, { readAt: () => 'now()' });
    return affected ?? 0;
  }
}
