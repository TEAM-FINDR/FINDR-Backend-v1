import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'user_term_consents' })
export class UserTermConsentEntity {
  @PrimaryColumn({ name: 'user_id', type: 'uuid' })
  userId!: string;

  @PrimaryColumn({ name: 'term_id', type: 'uuid' })
  termId!: string;

  @Column({ type: 'integer' })
  version!: number;

  @Column({ type: 'boolean' })
  agreed!: boolean;

  @Column({ name: 'consented_at', type: 'timestamptz' })
  consentedAt!: Date;
}
