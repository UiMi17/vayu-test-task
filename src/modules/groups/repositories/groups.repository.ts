import { Injectable } from '@nestjs/common';
import { GroupStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../../../prisma/prisma.service';
import { IGroupsRepository } from '../../../types/repositories/groups.repository';

@Injectable()
export class GroupsRepository implements IGroupsRepository {
  constructor(private readonly prisma: PrismaService) {}

  findManyPaginated(skip: number, take: number) {
    return this.prisma.group.findMany({ skip, take, orderBy: { id: 'asc' } });
  }

  async setGroupStatus(groupId: number, status: GroupStatus, tx?: Prisma.TransactionClient) {
    const client = tx ?? this.prisma;
    return client.group.update({ where: { id: groupId }, data: { status } });
  }
}


