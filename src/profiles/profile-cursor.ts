import { ApiErrorCode, ApiException } from '../common/errors/api-error';

export interface ProfileItemCursor {
  createdAt: string;
  id: string;
}

const invalidCursor = () => new ApiException(400, ApiErrorCode.INVALID_REQUEST, '커서 값이 올바르지 않습니다.', 'cursor');

export function encodeProfileCursor(cursor: ProfileItemCursor): string {
  return Buffer.from(JSON.stringify(cursor)).toString('base64url');
}

export function decodeProfileCursor(value?: string): ProfileItemCursor | null {
  if (value === undefined) return null;
  if (!/^[A-Za-z0-9_-]+$/.test(value)) throw invalidCursor();

  try {
    const decoded = JSON.parse(Buffer.from(value, 'base64url').toString('utf8')) as { createdAt?: unknown; id?: unknown };
    if (typeof decoded.createdAt !== 'string' || typeof decoded.id !== 'string') throw invalidCursor();
    if (!Number.isFinite(new Date(decoded.createdAt).getTime())) throw invalidCursor();
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(decoded.id)) throw invalidCursor();
    return { createdAt: decoded.createdAt, id: decoded.id };
  } catch {
    throw invalidCursor();
  }
}
