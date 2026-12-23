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
import { CreateOrderSellerDto } from './dto/create-order-seller.dto';
import { QueryOrderSellerDto } from './dto/query-order-seller.dto';
import { UpdateOrderSellerDto } from './dto/update-order-seller.dto';
import { OrderSellersService } from './order-sellers.service';

@Controller('order-sellers')
export class OrderSellersController {
  constructor(private readonly orderSellersService: OrderSellersService) {}

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.CUSTOMER)
  @Post()
  create(@Body() orderSeller: CreateOrderSellerDto) {
    return this.orderSellersService.create(orderSeller);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.CUSTOMER)
  @Get()
  query(@Query() query: QueryOrderSellerDto) {
    return this.orderSellersService.query(query);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.CUSTOMER)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.orderSellersService.findOne(id);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.CUSTOMER)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() orderSeller: UpdateOrderSellerDto,
  ) {
    return this.orderSellersService.update(id, orderSeller);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.CUSTOMER)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.orderSellersService.remove(id);
  }
}
