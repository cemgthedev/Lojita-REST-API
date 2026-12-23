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
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CouponUsagesService } from './coupon-usages.service';
import { CreateCouponUsageDto } from './dto/create-coupon-usage.dto';
import { QueryCouponUsageDto } from './dto/query-coupon-usage.dto';

@Controller('coupon-usages')
export class CouponUsagesController {
  constructor(private readonly couponUsagesService: CouponUsagesService) {}

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER, ROLE.CUSTOMER)
  @Post()
  create(@Body() couponUsage: CreateCouponUsageDto) {
    return this.couponUsagesService.create(couponUsage);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER, ROLE.CUSTOMER)
  @Get()
  query(@Query() query: QueryCouponUsageDto) {
    return this.couponUsagesService.query(query);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER, ROLE.CUSTOMER)
  @Get(':userId/:couponId/:orderId')
  findOne(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('couponId', ParseIntPipe) couponId: number,
    @Param('orderId', ParseIntPipe) orderId: number,
  ) {
    return this.couponUsagesService.findOne(userId, couponId, orderId);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER, ROLE.CUSTOMER)
  @Delete(':userId/:couponId/:orderId')
  remove(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('couponId', ParseIntPipe) couponId: number,
    @Param('orderId', ParseIntPipe) orderId: number,
  ) {
    return this.couponUsagesService.remove(userId, couponId, orderId);
  }
}
