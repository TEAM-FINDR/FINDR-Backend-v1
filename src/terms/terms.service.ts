import { Injectable } from '@nestjs/common';
import { ApiErrorCode, ApiException } from '../common/errors/api-error';
import { QueryTermsDto, SaveTermConsentsDto } from './dto/terms.dto';
import { TermsRepository } from './ports/terms.repository';

@Injectable()
export class TermsService {
  constructor(private readonly terms: TermsRepository) {}

  async getLatest(input: QueryTermsDto) {
    const records = await this.terms.getLatest(input.locale);
    return records.map((term) => ({
      termId: term.id,
      termKey: term.termKey,
      version: term.version,
      locale: term.locale,
      required: term.isRequired,
      title: term.title,
      content: term.content,
    }));
  }

  async saveConsents(userId: string, input: SaveTermConsentsDto) {
    const records = await this.terms.saveConsents(userId, input.value);
    if (!records) {
      throw new ApiException(400, ApiErrorCode.INVALID_REQUEST, '약관 ID와 버전이 일치하지 않습니다.');
    }
    return records;
  }
}
