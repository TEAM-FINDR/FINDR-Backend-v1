import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AccessTokenGuard } from '../auth/auth.guard';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfileService } from './profile.service';

@ApiTags('프로필')
@ApiBearerAuth('access-token')
@UseGuards(AccessTokenGuard)
@Controller('profile')
export class ProfileController {
  constructor(private readonly profiles: ProfileService) {}

  @Get()
  @ApiOperation({ summary: '내 프로필 조회' })
  get(@CurrentUser() user: AuthUser) { return this.profiles.get(user.userId); }

  @Patch()
  @ApiOperation({ summary: '내 프로필 생성 또는 수정' })
  update(@CurrentUser() user: AuthUser, @Body() input: UpdateProfileDto) { return this.profiles.update(user.userId, input); }
}
