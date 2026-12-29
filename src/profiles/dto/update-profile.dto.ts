import { Transform } from 'class-transformer';
import { ArrayMaxSize, ArrayUnique, IsArray, IsInt, IsOptional, IsString, Length, Min, ValidateBy, ValidateIf } from 'class-validator';

const trim = (value: unknown) => (typeof value === 'string' ? value.trim() : value);

export class UpdateProfileDto {
  @IsOptional()
  @IsInt()
  @Min(1900)
  @ValidateBy({ name: 'maxCurrentYear', validator: { validate: (value) => value <= new Date().getFullYear() } })
  birthYear?: number | null;

  @IsOptional()
  @Transform(({ value }) => trim(value))
  @IsString()
  @Length(1, 50)
  region?: string | null;

  @IsOptional()
  @Transform(({ value }) => trim(value))
  @IsString()
  @Length(1, 50)
  status?: string | null;

  // not IsOptional: null must be rejected
  @ValidateIf((_, value) => value !== undefined)
  @Transform(({ value }) => (Array.isArray(value) ? value.map(trim) : value))
  @IsArray()
  @ArrayMaxSize(20)
  @ArrayUnique()
  @IsString({ each: true })
  @Length(1, 50, { each: true })
  interests?: string[];
}
