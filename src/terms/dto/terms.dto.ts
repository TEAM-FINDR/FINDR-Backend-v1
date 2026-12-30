import { Type } from 'class-transformer';
import { ArrayMinSize, ArrayUnique, IsArray, IsBoolean, IsInt, IsOptional, IsString, IsUUID, Length, Min, ValidateNested } from 'class-validator';

export class QueryTermsDto {
  @IsOptional()
  @IsString()
  @Length(2, 35)
  locale?: string;
}

export class TermConsentEntryDto {
  @IsUUID()
  termId!: string;

  @IsInt()
  @Min(1)
  version!: number;

  @IsBoolean()
  agreed!: boolean;
}

export class SaveTermConsentsDto {
  @IsArray()
  @ArrayMinSize(1)
  @ArrayUnique((entry: TermConsentEntryDto) => entry?.termId)
  @ValidateNested({ each: true })
  @Type(() => TermConsentEntryDto)
  value!: TermConsentEntryDto[];
}
