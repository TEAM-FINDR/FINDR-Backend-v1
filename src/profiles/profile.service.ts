import { Injectable } from '@nestjs/common';
import { ApiErrorCode, ApiException } from '../common/errors/api-error';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfileRepository } from './ports/profile.repository';

@Injectable()
export class ProfileService {
  constructor(private readonly profiles: ProfileRepository) {}

  async get(userId: string) {
    const profile = await this.profiles.findByUserId(userId);
    return {
      birthYear: profile?.birthYear ?? null,
      region: profile?.region ?? null,
      status: profile?.status ?? null,
      interests: profile?.interests ?? [],
      updatedAt: profile?.updatedAt ?? null,
    };
  }

  async update(userId: string, input: UpdateProfileDto) {
    if (Object.values(input).every((value) => value === undefined)) {
      throw new ApiException(400, ApiErrorCode.INVALID_REQUEST, '수정할 항목이 없습니다.');
    }
    const updatedAt = await this.profiles.upsert(userId, input);
    return { id: userId, status: 'ACTIVE' as const, updatedAt };
  }
}
