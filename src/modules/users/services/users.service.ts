import { Inject, Injectable } from '@nestjs/common';
import { PaginationDto } from '../../../common/dto/pagination.dto';
import { IUsersRepository, USERS_REPOSITORY } from '../../../types/repositories/users.repository';
import { BulkUpdateUserStatusesDto } from '../dto/bulk-update-status.dto';
import { UserStatus } from '@prisma/client';
import { UserStatusDtoEnum } from 'src/types/enums/users.enums';

@Injectable()
export class UsersService {
  constructor(@Inject(USERS_REPOSITORY) private readonly usersRepo: IUsersRepository) {}

  async getUsers({ offset = 0, limit = 10 }: PaginationDto) {
    return this.usersRepo.findManyPaginated(offset, limit);
  }

  async bulkUpdateStatuses(dto: BulkUpdateUserStatusesDto) {
    const updates = dto.updates.map((u) => ({ id: u.userId, status: this.mapStatus(u.status) }));
    return this.usersRepo.bulkUpdateStatuses(updates);
  }

  private mapStatus(s: UserStatusDtoEnum): UserStatus {
    switch (s) {
      case UserStatusDtoEnum.pending:
        return 'pending';
      case UserStatusDtoEnum.active:
        return 'active';
      case UserStatusDtoEnum.blocked:
        return 'blocked';
    }
  }
}


