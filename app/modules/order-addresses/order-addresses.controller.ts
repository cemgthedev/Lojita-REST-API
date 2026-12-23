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
import { CreateOrderAddressDto } from './dto/create-order-address.dto';
import { QueryOrderAddressDto } from './dto/query-order-address.dto';
import { UpdateOrderAddressDto } from './dto/update-order-address.dto';
import { OrderAddressesService } from './order-addresses.service';

@Controller('order-addresses')
export class OrderAddressesController {
  constructor(private readonly orderAddressesService: OrderAddressesService) {}

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.CUSTOMER)
  @Post()
  create(@Body() orderAddress: CreateOrderAddressDto) {
    return this.orderAddressesService.create(orderAddress);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER, ROLE.CUSTOMER)
  @Get()
  query(@Query() query: QueryOrderAddressDto) {
    return this.orderAddressesService.query(query);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER, ROLE.CUSTOMER)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.orderAddressesService.findOne(id);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.CUSTOMER)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() orderAddress: UpdateOrderAddressDto,
  ) {
    return this.orderAddressesService.update(id, orderAddress);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.CUSTOMER)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.orderAddressesService.remove(id);
  }
}
