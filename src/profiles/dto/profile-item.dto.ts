import { Transform } from 'class-transformer';
import { IsISO8601, IsOptional, IsString, Length, Matches } from 'class-validator';

export class ProfileItemDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @Length(1, 100)
  name!: string;

  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  @IsISO8601({ strict: true })
  acquiredAt?: string | null;
}

export interface ProfileItemResponse {
  id: string;
  name: string;
  acquiredAt: string | null;
  createdAt: Date;
}

export interface ProfileItemListResponse {
  items: ProfileItemResponse[];
  nextCursor: string | null;
  total: number;
}

export interface ProfileItemCreatedResponse {
  id: string;
  status: 'CREATED';
  createdAt: Date;
}
