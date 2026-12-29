import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString, isUUID, Max, Min } from 'class-validator';
import { ApiErrorCode, ApiException } from './errors/api-error';

export class CursorQueryDto {
  @IsOptional()
  @IsString()
  cursor?: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit = 20;
}

/** Position of the last row served. `at` has millisecond precision, so its column must be timestamptz(3). */
export interface CursorKey { at: Date; id: string }

export interface CursorPage<T> { items: T[]; nextCursor: string | null; total: number }

export function decodeCursor(cursor?: string): CursorKey | null {
  if (cursor === undefined) return null;
  const [time, id] = Buffer.from(cursor, 'base64url').toString().split('_');
  const at = new Date(/^\d{1,15}$/.test(time) ? Number(time) : NaN);
  if (Number.isNaN(at.getTime()) || !isUUID(id)) {
    throw new ApiException(400, ApiErrorCode.INVALID_REQUEST, '커서가 유효하지 않습니다.', 'cursor');
  }
  return { at, id };
}

/** `rows` must be fetched with `limit + 1` so the extra row reveals whether another page exists. */
export function nextCursorOf<T>(rows: T[], limit: number, keyOf: (row: T) => CursorKey): string | null {
  if (rows.length <= limit) return null;
  const { at, id } = keyOf(rows[limit - 1]);
  return Buffer.from(`${at.getTime()}_${id}`).toString('base64url');
}
