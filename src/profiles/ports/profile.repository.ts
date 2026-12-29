import { UpdateProfileDto } from '../dto/update-profile.dto';
import { ProfileEntity } from '../entities/profile.entity';

export abstract class ProfileRepository {
  abstract findByUserId(userId: string): Promise<ProfileEntity | null>;
  // undefined keeps the stored value, null clears it; returns the new updatedAt
  abstract upsert(userId: string, changes: UpdateProfileDto): Promise<Date>;
}
