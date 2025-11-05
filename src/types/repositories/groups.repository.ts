import { Group, GroupStatus, Prisma } from '@prisma/client';

export const GROUPS_REPOSITORY = Symbol('GROUPS_REPOSITORY');

export interface IGroupsRepository {
  findManyPaginated(skip: number, take: number): Promise<Group[]>;
  setGroupStatus(groupId: number, status: GroupStatus, tx?: Prisma.TransactionClient): Promise<Group>;
}


