import { Roles } from '@/auth/decorators/roles.decorator';
import { AuthTokenGuard } from '@/auth/guards/auth.guard';
import { RolesGuard } from '@/auth/guards/roles.guard';
import { ROLE } from '@/modules/users/enums/role.enum';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AttributesValuesService } from './attributes-values.service';
import { CreateAttributesValueDto } from './dto/create-attributes-value.dto';
import { QueryAttributesValueDto } from './dto/query-attributes-value.dto';
import { UpdateAttributesValueDto } from './dto/update-attributes-value.dto';

@Controller('attributes-values')
export class AttributesValuesController {
  constructor(
    private readonly attributesValuesService: AttributesValuesService,
  ) {}

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER)
  @Post()
  create(@Body() attributesValue: CreateAttributesValueDto) {
    return this.attributesValuesService.create(attributesValue);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER)
  @Get()
  query(@Query() query: QueryAttributesValueDto) {
    return this.attributesValuesService.query(query);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.attributesValuesService.findOne(id);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() attributesValue: UpdateAttributesValueDto,
  ) {
    return this.attributesValuesService.update(id, attributesValue);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.attributesValuesService.remove(id);
  }
}
