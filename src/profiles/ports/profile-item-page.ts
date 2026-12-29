import { ProfileItemCursor } from '../profile-cursor';

export interface ProfileItemPage<T> {
  items: T[];
  nextCursor: ProfileItemCursor | null;
  total: number;
}
