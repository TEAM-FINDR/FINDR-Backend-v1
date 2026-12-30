import { IsIn, IsOptional } from 'class-validator';
import { CursorQueryDto } from '../../common/pagination';

export class NotificationListQueryDto extends CursorQueryDto {
  @IsOptional()
  @IsIn(['true', 'false'])
  unreadOnly?: 'true' | 'false';
}
