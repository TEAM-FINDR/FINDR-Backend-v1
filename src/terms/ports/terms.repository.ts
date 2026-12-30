import { TermEntity } from '../entities/term.entity';
import { TermConsentEntryDto } from '../dto/terms.dto';

export abstract class TermsRepository {
  abstract getLatest(locale?: string): Promise<TermEntity[]>;
  abstract saveConsents(userId: string, consents: TermConsentEntryDto[]): Promise<Array<{
    termId: string;
    version: number;
    agreed: boolean;
    consentedAt: Date;
  }> | null>;
}
