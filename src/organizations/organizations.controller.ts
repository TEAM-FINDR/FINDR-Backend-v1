import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { IdParamDto } from '../common/dto/id-param.dto';
import { OrganizationsService } from './organizations.service';

@ApiTags('기관')
@Controller('organizations')
export class OrganizationsController {
  constructor(private readonly organizations: OrganizationsService) {}

  @Get(':id')
  @ApiOperation({ summary: '기관 정보 조회' })
  get(@Param() { id }: IdParamDto) { return this.organizations.get(id); }
}
