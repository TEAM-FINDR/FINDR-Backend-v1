import { Body, Controller, Delete, HttpCode, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AccessTokenGuard } from '../auth/auth.guard';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { IdParamDto } from '../common/dto/id-param.dto';
import { DevicesService } from './devices.service';
import { RegisterDeviceDto } from './dto/register-device.dto';

@ApiTags('기기')
@ApiBearerAuth('access-token')
@UseGuards(AccessTokenGuard)
@Controller('devices')
export class DevicesController {
  constructor(private readonly devices: DevicesService) {}

  @Post()
  @ApiOperation({ summary: '푸시 기기 등록' })
  register(@CurrentUser() user: AuthUser, @Body() input: RegisterDeviceDto) {
    return this.devices.register(user.userId, input);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: '푸시 기기 제거' })
  remove(@CurrentUser() user: AuthUser, @Param() { id }: IdParamDto) {
    return this.devices.remove(user.userId, id);
  }
}
