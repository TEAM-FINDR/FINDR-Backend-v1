import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';
import type { JsonValue } from '../dto/profile-item.dto';

@Entity({ name: 'profile_educations' })
@Index('profile_educations_list_cursor_idx', ['userId', 'createdAt', 'id'])
export class ProfileEducationEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId!: string;

  @Column({ type: 'varchar', length: 100 })
  name!: string;

  @Column({ name: 'acquired_at', type: 'date', nullable: true })
  acquiredAt!: string | null;

  @Column({ type: 'jsonb', default: () => "'{}'::jsonb" })
  metadata!: Record<string, JsonValue>;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz', precision: 3 })
  createdAt!: Date;
}
