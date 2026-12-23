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
import { CreateFavoriteDto } from './dto/create-favorite.dto';
import { QueryFavoriteDto } from './dto/query-favorite.dto';
import { UpdateFavoriteDto } from './dto/update-favorite.dto';
import { FavoritesService } from './favorites.service';

@Controller('favorites')
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER, ROLE.CUSTOMER)
  @Post()
  create(@Body() favorite: CreateFavoriteDto) {
    return this.favoritesService.create(favorite);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER, ROLE.CUSTOMER)
  @Get()
  query(@Query() query: QueryFavoriteDto) {
    return this.favoritesService.query(query);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER, ROLE.CUSTOMER)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.favoritesService.findOne(id);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER, ROLE.CUSTOMER)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() favorite: UpdateFavoriteDto,
  ) {
    return this.favoritesService.update(id, favorite);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER, ROLE.CUSTOMER)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.favoritesService.remove(id);
  }
}
