import { IsUUID } from 'class-validator';

export class OpportunityIdParamDto {
  @IsUUID()
  opportunityId!: string;
}
