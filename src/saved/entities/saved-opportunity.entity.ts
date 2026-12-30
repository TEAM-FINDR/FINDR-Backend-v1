import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'saved_opportunities' })
@Index('saved_opportunities_user_opportunity_unique', ['userId', 'opportunityId'], { unique: true })
@Index('saved_opportunities_user_created_idx', ['userId', 'createdAt', 'id'])
@Index('saved_opportunities_opportunity_id_idx', ['opportunityId'])
export class SavedOpportunityEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId!: string;

  @Column({ name: 'opportunity_id', type: 'uuid' })
  opportunityId!: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz', precision: 3 })
  createdAt!: Date;
}
