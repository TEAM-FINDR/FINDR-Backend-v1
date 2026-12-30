import { Transform } from 'class-transformer';
import { IsISO8601, IsObject, IsOptional, IsString, Length, Matches, ValidateIf } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

export class ProfileItemDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @Length(1, 100)
  name!: string;

  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  @IsISO8601({ strict: true })
  acquiredAt?: string | null;

  // Preserve arbitrary platform-specific JSON fields without key whitelisting.
  @ApiPropertyOptional({ type: 'object', additionalProperties: true })
  @ValidateIf((_, value) => value !== undefined)
  @IsObject()
  metadata?: Record<string, JsonValue>;
}

export interface ProfileItemResponse {
  id: string;
  name: string;
  acquiredAt: string | null;
  metadata: Record<string, JsonValue>;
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
