import { ROLE } from '@/modules/users/enums/role.enum';
import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsNotEmpty } from 'class-validator';

export class CreateChatParticipantDto {
  @IsEnum(ROLE)
  @IsNotEmpty()
  role!: ROLE;

  @IsInt()
  @Type(() => Number)
  @IsNotEmpty()
  chatId!: number;

  @IsInt()
  @Type(() => Number)
  @IsNotEmpty()
  userId!: number;
}
