import { Transform } from 'class-transformer';
import { IsIn, IsOptional, IsString, Length, ValidateIf } from 'class-validator';
import { CursorQueryDto } from '../../common/pagination';
import { ApplySource } from '../entities/opportunity-apply-click.entity';
import { OpportunitySort } from '../ports/opportunities.repository';

export class OpportunityListQueryDto extends CursorQueryDto {
  @IsOptional()
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
  @IsString()
  @Length(1, 100)
  query?: string;

  @IsOptional()
  @IsString()
  @Length(1, 50)
  category?: string;

  @IsOptional()
  @IsString()
  @Length(1, 50)
  region?: string;

  @IsOptional()
  @IsString()
  @Length(1, 50)
  format?: string;

  @IsIn(['latest', 'deadline'])
  sort: OpportunitySort = 'latest';
}

export class ApplyOpportunityDto {
  // not IsOptional: an explicit null must be rejected, not stored
  @ValidateIf((_, value) => value !== undefined)
  @IsIn(['APP', 'WEB'])
  source: ApplySource = 'APP';
}
