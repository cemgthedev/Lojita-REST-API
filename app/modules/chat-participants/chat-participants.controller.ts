import { Roles } from '@/auth/decorators/roles.decorator';
import { AuthTokenGuard } from '@/auth/guards/auth.guard';
import { RolesGuard } from '@/auth/guards/roles.guard';
import { QueryChatParticipantDto } from '@/modules/chat-participants/dto/query-chat-participant.dto';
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
import { ChatParticipantsService } from './chat-participants.service';
import { CreateChatParticipantDto } from './dto/create-chat-participant.dto';
import { UpdateChatParticipantDto } from './dto/update-chat-participant.dto';

@Controller('chat-participants')
export class ChatParticipantsController {
  constructor(
    private readonly chatParticipantsService: ChatParticipantsService,
  ) {}

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER, ROLE.CUSTOMER)
  @Post()
  create(@Body() chatParticipant: CreateChatParticipantDto) {
    return this.chatParticipantsService.create(chatParticipant);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER, ROLE.CUSTOMER)
  @Get()
  findAll(@Query() query: QueryChatParticipantDto) {
    return this.chatParticipantsService.query(query);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER, ROLE.CUSTOMER)
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.chatParticipantsService.findOne(+id);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT, ROLE.SELLER, ROLE.CUSTOMER)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() chatParticipant: UpdateChatParticipantDto,
  ) {
    return this.chatParticipantsService.update(+id, chatParticipant);
  }

  @UseGuards(AuthTokenGuard, RolesGuard)
  @Roles(ROLE.ADMIN, ROLE.SUPPORT)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.chatParticipantsService.remove(+id);
  }
}
