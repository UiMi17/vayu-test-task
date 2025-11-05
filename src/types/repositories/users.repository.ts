import { Prisma, User, UserStatus } from '@prisma/client';

export const USERS_REPOSITORY = Symbol('USERS_REPOSITORY');

export interface IUsersRepository {
  findManyPaginated(skip: number, take: number): Promise<User[]>;
  bulkUpdateStatuses(updates: Array<{ id: number; status: UserStatus }>): Promise<{ updated: number }>;
  removeUserFromGroup(userId: number, tx?: Prisma.TransactionClient): Promise<User>;
  countUsersInGroup(groupId: number, tx?: Prisma.TransactionClient): Promise<number>;
}


