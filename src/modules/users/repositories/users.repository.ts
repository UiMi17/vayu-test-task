import { Injectable } from '@nestjs/common';
import { Prisma, User, UserStatus } from '@prisma/client';
import { PrismaService } from '../../../prisma/prisma.service';
import { IUsersRepository } from '../../../types/repositories/users.repository';

@Injectable()
export class UsersRepository implements IUsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  findManyPaginated(skip: number, take: number) {
    return this.prisma.user.findMany({ skip, take, orderBy: { id: 'asc' } });
  }

  async bulkUpdateStatuses(updates: Array<{ id: number; status: UserStatus }>) {
    const operations: Prisma.PrismaPromise<User>[] = updates.map(({ id, status }) =>
      this.prisma.user.update({ where: { id }, data: { status } })
    );
    await this.prisma.$transaction(operations);
    return { updated: updates.length };
  }

  async removeUserFromGroup(userId: number, tx?: Prisma.TransactionClient) {
    const client = tx ?? this.prisma;
    return client.user.update({ where: { id: userId }, data: { groupId: null } });
  }

  async countUsersInGroup(groupId: number, tx?: Prisma.TransactionClient) {
    const client = tx ?? this.prisma;
    return client.user.count({ where: { groupId } });
  }
}


