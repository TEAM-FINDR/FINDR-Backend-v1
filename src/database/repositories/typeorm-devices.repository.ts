import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DeviceEntity } from '../../devices/entities/device.entity';
import { DevicesRepository } from '../../devices/ports/devices.repository';

@Injectable()
export class TypeOrmDevicesRepository extends DevicesRepository {
  constructor(@InjectRepository(DeviceEntity) private readonly devices: Repository<DeviceEntity>) { super(); }

  async register(userId: string, token: string, platform: string) {
    // A token that changes owner takes a fresh id, so the previous owner's id stops referring to it.
    const [row] = await this.devices.query(`
      INSERT INTO "devices" AS d ("user_id", "token", "platform") VALUES ($1, $2, $3)
      ON CONFLICT ("token") DO UPDATE SET
        "id" = CASE WHEN d."user_id" = EXCLUDED."user_id" THEN d."id" ELSE EXCLUDED."id" END,
        "created_at" = CASE WHEN d."user_id" = EXCLUDED."user_id" THEN d."created_at" ELSE EXCLUDED."created_at" END,
        "user_id" = EXCLUDED."user_id",
        "platform" = EXCLUDED."platform",
        "updated_at" = now()
      RETURNING "id", "created_at" AS "createdAt"
    `, [userId, token, platform]);
    return row as Pick<DeviceEntity, 'id' | 'createdAt'>;
  }

  async remove(userId: string, id: string) {
    return (await this.devices.delete({ id, userId })).affected === 1;
  }
}
