import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, In, Repository } from 'typeorm';
import { TermConsentEntryDto } from '../../terms/dto/terms.dto';
import { TermEntity } from '../../terms/entities/term.entity';
import { TermsRepository } from '../../terms/ports/terms.repository';

@Injectable()
export class TypeOrmTermsRepository extends TermsRepository {
  constructor(
    private readonly dataSource: DataSource,
    @InjectRepository(TermEntity) private readonly terms: Repository<TermEntity>,
  ) { super(); }

  getLatest(locale?: string) {
    const query = this.terms.createQueryBuilder('term')
      .distinctOn(['term.termKey', 'term.locale'])
      .orderBy('term.termKey', 'ASC')
      .addOrderBy('term.locale', 'ASC')
      .addOrderBy('term.version', 'DESC');
    if (locale !== undefined) query.where('term.locale = :locale', { locale });
    return query.getMany();
  }

  saveConsents(userId: string, consents: TermConsentEntryDto[]) {
    return this.dataSource.transaction(async (manager) => {
      const termRepository = manager.getRepository(TermEntity);
      const requestedIds = consents.map((consent) => consent.termId);
      const terms = await termRepository.findBy({ id: In(requestedIds) });
      const versions = new Map(terms.map((term) => [term.id, term.version]));
      if (consents.some((consent) => versions.get(consent.termId) !== consent.version)) return null;

      const saved: Array<{ termId: string; version: number; agreed: boolean; consentedAt: Date }> = [];
      for (const consent of consents) {
        const [row] = await manager.query(
          `INSERT INTO "user_term_consents" ("user_id", "term_id", "version", "agreed", "consented_at")
           VALUES ($1, $2, $3, $4, clock_timestamp())
           ON CONFLICT ("user_id", "term_id") DO UPDATE
             SET "version" = EXCLUDED."version", "agreed" = EXCLUDED."agreed", "consented_at" = clock_timestamp()
           RETURNING "term_id" AS "termId", "version", "agreed", "consented_at" AS "consentedAt"`,
          [userId, consent.termId, consent.version, consent.agreed],
        );
        saved.push({ termId: row.termId, version: row.version, agreed: row.agreed, consentedAt: row.consentedAt });
      }
      return saved;
    });
  }
}
