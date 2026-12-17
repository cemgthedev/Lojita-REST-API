import { PaginationDto } from '@/common/dtos/pagination.dto';
import { ROLE } from '@/modules/users/enums/role.enum';
import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsOptional } from 'class-validator';

export class QueryChatParticipantDto extends PaginationDto {
  @IsOptional()
  @IsEnum(ROLE)
  role?: ROLE;

  @IsOptional()
  @IsInt()
  @Type(() => Number)
  chatId?: number;

  @IsOptional()
  @IsInt()
  @Type(() => Number)
  userId?: number;
}
