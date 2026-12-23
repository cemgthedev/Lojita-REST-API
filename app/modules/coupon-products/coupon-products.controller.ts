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
import { CouponProductsService } from './coupon-products.service';
import { CreateCouponProductDto } from './dto/create-coupon-product.dto';
import { QueryCouponProductDto } from './dto/query-coupon-product.dto';
import { UpdateCouponProductDto } from './dto/update-coupon-product.dto';

@Controller('coupon-products')
export class CouponProductsController {
  constructor(private readonly couponProductsService: CouponProductsService) {}

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER)
  @Post()
  create(@Body() couponProduct: CreateCouponProductDto) {
    return this.couponProductsService.create(couponProduct);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER)
  @Get()
  query(@Query() query: QueryCouponProductDto) {
    return this.couponProductsService.query(query);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER)
  @Get(':couponId/:productId')
  findOne(
    @Param('couponId', ParseIntPipe) couponId: number,
    @Param('productId', ParseIntPipe) productId: number,
  ) {
    return this.couponProductsService.findOne(couponId, productId);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER)
  @Patch(':couponId/:productId')
  update(
    @Param('couponId', ParseIntPipe) couponId: number,
    @Param('productId', ParseIntPipe) productId: number,
    @Body() couponProduct: UpdateCouponProductDto,
  ) {
    return this.couponProductsService.update(
      couponId,
      productId,
      couponProduct,
    );
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER)
  @Delete(':couponId/:productId')
  remove(
    @Param('couponId', ParseIntPipe) couponId: number,
    @Param('productId', ParseIntPipe) productId: number,
  ) {
    return this.couponProductsService.remove(couponId, productId);
  }
}
