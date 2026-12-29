import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { TypeOrmDevicesRepository } from '../database/repositories/typeorm-devices.repository';
import { DevicesController } from './devices.controller';
import { DevicesService } from './devices.service';
import { DeviceEntity } from './entities/device.entity';
import { DevicesRepository } from './ports/devices.repository';

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([DeviceEntity])],
  controllers: [DevicesController],
  providers: [DevicesService, { provide: DevicesRepository, useClass: TypeOrmDevicesRepository }],
})
export class DevicesModule {}
