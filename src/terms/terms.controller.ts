import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AccessTokenGuard } from '../auth/auth.guard';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { QueryTermsDto, SaveTermConsentsDto } from './dto/terms.dto';
import { TermsService } from './terms.service';

@ApiTags('Terms')
@Controller()
export class TermsController {
  constructor(private readonly terms: TermsService) {}

  @Get('terms')
  @ApiOperation({ summary: '필수·선택 약관 최신 버전 조회' })
  getLatest(@Query() query: QueryTermsDto) {
    return this.terms.getLatest(query);
  }

  @Post('users/me/consents')
  @UseGuards(AccessTokenGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: '약관별 동의 상태 저장' })
  saveConsents(@CurrentUser() user: AuthUser, @Body() input: SaveTermConsentsDto) {
    return this.terms.saveConsents(user.userId, input);
  }
}
