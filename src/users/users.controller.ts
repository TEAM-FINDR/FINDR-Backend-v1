import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { AccessTokenGuard } from '../auth/auth.guard';
import { AuthService } from '../auth/auth.service';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { Transform } from 'class-transformer';
import { IsEmail, IsString, MaxLength, MinLength, ValidateIf } from 'class-validator';
import { UpdateProfileDto } from '../profiles/dto/update-profile.dto';
import { ProfileService } from '../profiles/profile.service';
import { VerifyEmailChangeDto } from '../auth/dto/auth.dto';

class UpdateMeDto extends UpdateProfileDto {
  @ValidateIf((input: UpdateMeDto) => input.newEmail !== undefined)
  @Transform(({ value }) => typeof value === 'string' ? value.trim().toLowerCase() : value)
  @IsEmail()
  @MaxLength(320)
  newEmail?: string;

  @ValidateIf((input: UpdateMeDto) => input.newEmail !== undefined)
  @IsString()
  @MinLength(8)
  @MaxLength(72)
  currentPassword?: string;
}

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
  async updateMe(@CurrentUser() user: AuthUser, @Body() input: UpdateMeDto) {
    const profileInput = {
      birthYear: input.birthYear,
      region: input.region,
      status: input.status,
      interests: input.interests,
    };
    const hasProfileChanges = Object.values(profileInput).some((value) => value !== undefined);
    const profile = hasProfileChanges
      ? await this.profiles.update(user.userId, profileInput)
      : { id: user.userId, status: 'ACTIVE' as const };
    const emailChange = input.newEmail
      ? await this.auth.requestEmailChange(user.userId, {
          email: input.newEmail,
          currentPassword: input.currentPassword!,
        })
      : null;
    return emailChange ? { ...profile, emailChange } : profile;
  }

  @Post('me/email-change/confirm')
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @ApiOperation({ summary: '내 계정 이메일 변경 확인' })
  confirmEmailChange(@CurrentUser() user: AuthUser, @Body() input: VerifyEmailChangeDto) {
    return this.auth.confirmEmailChange(user.userId, input);
  }

  @Delete('me')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: '회원 탈퇴' })
  deleteMe(@CurrentUser() user: AuthUser): Promise<void> {
    return this.auth.deleteCurrentUser(user.userId);
  }
}
