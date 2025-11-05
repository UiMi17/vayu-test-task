import { ArrayMaxSize, IsArray, IsEnum, IsInt, IsNotEmpty, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { UserStatusDtoEnum } from 'src/types/enums/users.enums';


export class UserStatusUpdateItemDto {
  @IsInt()
  userId!: number;

  @IsEnum(UserStatusDtoEnum)
  status!: UserStatusDtoEnum;
}

export class BulkUpdateUserStatusesDto {
  @IsArray()
  @ArrayMaxSize(500)
  @ValidateNested({ each: true })
  @Type(() => UserStatusUpdateItemDto)
  @IsNotEmpty()
  updates!: UserStatusUpdateItemDto[];
}


