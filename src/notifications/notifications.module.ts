import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { TypeOrmNotificationsRepository } from '../database/repositories/typeorm-notifications.repository';
import { DevicesModule } from '../devices/devices.module';
import { NotificationSettingsModule } from '../notification-settings/notification-settings.module';
import { EventsModule } from '../events/events.module';
import { DeadlineReminderPlanner } from './deadline-reminder.planner';
import { DeadlineReminderScheduler } from './deadline-reminder.scheduler';
import { NotificationEntity } from './entities/notification.entity';
import { NotificationEventHandler } from './notification-event.handler';
import { NotificationsController } from './notifications.controller';
import { NotificationsService } from './notifications.service';
import { NotificationsRepository } from './ports/notifications.repository';

@Module({
  imports: [AuthModule, NotificationSettingsModule, DevicesModule, EventsModule, TypeOrmModule.forFeature([NotificationEntity])],
  controllers: [NotificationsController],
  providers: [
    DeadlineReminderPlanner,
    DeadlineReminderScheduler,
    NotificationEventHandler,
    NotificationsService,
    { provide: NotificationsRepository, useClass: TypeOrmNotificationsRepository },
  ],
})
export class NotificationsModule {}
