import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Patch, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AccessTokenGuard } from '../auth/auth.guard';
import { AuthService } from '../auth/auth.service';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { UpdateProfileDto } from '../profiles/dto/update-profile.dto';
import { ProfileService } from '../profiles/profile.service';

@ApiTags('사용자')
@ApiBearerAuth('access-token')
@UseGuards(AccessTokenGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly auth: AuthService, private readonly profiles: ProfileService) {}

  @Get('me')
  @ApiOperation({ summary: '내 정보 조회' })
  me(@CurrentUser() user: AuthUser) { return this.auth.getCurrentUser(user.userId); }

  @Patch('me')
  @ApiOperation({ summary: '내 계정 정보 수정' })
  updateMe(@CurrentUser() user: AuthUser, @Body() input: UpdateProfileDto) {
    return this.profiles.update(user.userId, input);
  }

  @Delete('me')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: '회원 탈퇴' })
  deleteMe(@CurrentUser() user: AuthUser): Promise<void> {
    return this.auth.deleteCurrentUser(user.userId);
  }
}
