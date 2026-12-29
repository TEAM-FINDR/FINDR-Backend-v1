import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity({ name: 'opportunities' })
export class OpportunityEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'organization_id', type: 'uuid' })
  organizationId!: string;

  @Column({ type: 'varchar', length: 200 })
  title!: string;

  @Column({ type: 'varchar', length: 50 })
  category!: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  region!: string | null;

  @Column({ type: 'varchar', length: 50, nullable: true })
  format!: string | null;

  @Column({ type: 'text', nullable: true })
  target!: string | null;

  @Column({ type: 'text', nullable: true })
  benefits!: string | null;

  @Column({ name: 'recruit_starts_at', type: 'timestamptz', nullable: true })
  recruitStartsAt!: Date | null;

  @Column({ name: 'deadline_at', type: 'timestamptz', precision: 3, nullable: true })
  deadlineAt!: Date | null;

  @Column({ name: 'activity_starts_on', type: 'date', nullable: true })
  activityStartsOn!: string | null;

  @Column({ name: 'activity_ends_on', type: 'date', nullable: true })
  activityEndsOn!: string | null;

  @Column({ name: 'apply_url', type: 'text', nullable: true })
  applyUrl!: string | null;

  @Column({ name: 'is_public', type: 'boolean', default: false })
  isPublic!: boolean;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz', precision: 3 })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt!: Date;
}
