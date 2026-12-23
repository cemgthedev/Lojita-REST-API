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
import { CreateVariantImageDto } from './dto/create-variant-image.dto';
import { QueryVariantImageDto } from './dto/query-variant-image.dto';
import { UpdateVariantImageDto } from './dto/update-variant-image.dto';
import { VariantImagesService } from './variant-images.service';

@Controller('variant-images')
export class VariantImagesController {
  constructor(private readonly variantImagesService: VariantImagesService) {}

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER)
  @Post()
  create(@Body() variantImage: CreateVariantImageDto) {
    return this.variantImagesService.create(variantImage);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER, ROLE.CUSTOMER)
  @Get()
  query(@Query() query: QueryVariantImageDto) {
    return this.variantImagesService.query(query);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER, ROLE.CUSTOMER)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.variantImagesService.findOne(id);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() variantImage: UpdateVariantImageDto,
  ) {
    return this.variantImagesService.update(id, variantImage);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.variantImagesService.remove(id);
  }
}
