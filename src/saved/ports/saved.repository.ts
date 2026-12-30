import { CursorKey } from '../../common/pagination';
import { SavedOpportunityEntity } from '../entities/saved-opportunity.entity';

export abstract class SavedRepository {
  abstract save(userId: string, opportunityId: string): Promise<Pick<SavedOpportunityEntity, 'id' | 'createdAt'>>;
  abstract remove(userId: string, opportunityId: string): Promise<void>;
  abstract findPage(userId: string, take: number, after: CursorKey | null): Promise<SavedOpportunityEntity[]>;
  abstract count(userId: string): Promise<number>;
}
