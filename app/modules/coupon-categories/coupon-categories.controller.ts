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
import { CouponCategoriesService } from './coupon-categories.service';
import { CreateCouponCategoryDto } from './dto/create-coupon-category.dto';
import { QueryCouponCategoryDto } from './dto/query-coupon-category.dto';
import { UpdateCouponCategoryDto } from './dto/update-coupon-category.dto';

@Controller('coupon-categories')
export class CouponCategoriesController {
  constructor(
    private readonly couponCategoriesService: CouponCategoriesService,
  ) {}

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT)
  @Post()
  create(@Body() couponCategory: CreateCouponCategoryDto) {
    return this.couponCategoriesService.create(couponCategory);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER)
  @Get()
  query(@Query() query: QueryCouponCategoryDto) {
    return this.couponCategoriesService.query(query);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER)
  @Get(':couponId/:categoryId')
  findOne(
    @Param('couponId', ParseIntPipe) couponId: number,
    @Param('categoryId', ParseIntPipe) categoryId: number,
  ) {
    return this.couponCategoriesService.findOne(couponId, categoryId);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT)
  @Patch(':couponId/:categoryId')
  update(
    @Param('couponId', ParseIntPipe) couponId: number,
    @Param('categoryId', ParseIntPipe) categoryId: number,
    @Body() couponCategory: UpdateCouponCategoryDto,
  ) {
    return this.couponCategoriesService.update(
      couponId,
      categoryId,
      couponCategory,
    );
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT)
  @Delete(':couponId/:categoryId')
  remove(
    @Param('couponId', ParseIntPipe) couponId: number,
    @Param('categoryId', ParseIntPipe) categoryId: number,
  ) {
    return this.couponCategoriesService.remove(couponId, categoryId);
  }
}
