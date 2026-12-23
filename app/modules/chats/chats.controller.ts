import { Roles } from '@/auth/decorators/roles.decorator';
import { AuthTokenGuard } from '@/auth/guards/auth.guard';
import { RolesGuard } from '@/auth/guards/roles.guard';
import { QueryChatDto } from '@/modules/chats/dto/query-chat.dto';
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
import { ChatsService } from './chats.service';
import { CreateChatDto } from './dto/create-chat.dto';
import { UpdateChatDto } from './dto/update-chat.dto';

@Controller('chats')
export class ChatsController {
  constructor(private readonly chatsService: ChatsService) {}

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER, ROLE.CUSTOMER)
  @Post()
  create(@Body() chat: CreateChatDto) {
    return this.chatsService.create(chat);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER, ROLE.CUSTOMER)
  @Get()
  findAll(@Query() query: QueryChatDto) {
    return this.chatsService.query(query);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER, ROLE.CUSTOMER)
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.chatsService.findOne(+id);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER, ROLE.CUSTOMER)
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() chat: UpdateChatDto) {
    return this.chatsService.update(+id, chat);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.chatsService.remove(+id);
  }
}
