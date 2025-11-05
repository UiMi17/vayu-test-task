import { Inject, Injectable } from '@nestjs/common';
import { PaginationDto } from '../../../common/dto/pagination.dto';
import { IGroupsRepository, GROUPS_REPOSITORY } from '../../../types/repositories/groups.repository';
import { IUsersRepository, USERS_REPOSITORY } from '../../../types/repositories/users.repository';
import { GroupStatus } from '@prisma/client';
import { ITransactionService, TRANSACTION_SERVICE } from '../../../types/services/transaction.service';

@Injectable()
export class GroupsService {
  constructor(
    @Inject(GROUPS_REPOSITORY) private readonly groupsRepo: IGroupsRepository,
    @Inject(USERS_REPOSITORY) private readonly usersRepo: IUsersRepository,
    @Inject(TRANSACTION_SERVICE) private readonly txService: ITransactionService
  ) {}

  async getGroups({ offset = 0, limit = 10 }: PaginationDto) {
    return this.groupsRepo.findManyPaginated(offset, limit);
  }

  async removeUserFromGroup(groupId: number, userId: number) {
    await this.txService.runInTransaction(async (tx) => {
      await this.usersRepo.removeUserFromGroup(userId, tx);
      const remaining = await this.usersRepo.countUsersInGroup(groupId, tx);
      const newStatus: GroupStatus = remaining === 0 ? 'empty' : 'notEmpty';
      await this.groupsRepo.setGroupStatus(groupId, newStatus, tx);
    });
  }
}


