import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'terms' })
@Index('terms_key_version_locale_unique', ['termKey', 'version', 'locale'], { unique: true })
@Index('terms_latest_lookup_idx', ['termKey', 'locale', 'version'])
export class TermEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'term_key', type: 'varchar', length: 100 })
  termKey!: string;

  @Column({ type: 'integer' })
  version!: number;

  @Column({ type: 'varchar', length: 35 })
  locale!: string;

  @Column({ name: 'is_required', type: 'boolean' })
  isRequired!: boolean;

  @Column({ type: 'varchar', length: 200 })
  title!: string;

  @Column({ type: 'text' })
  content!: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;
}
