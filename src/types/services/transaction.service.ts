import { Prisma } from '@prisma/client';

export const TRANSACTION_SERVICE = Symbol('TRANSACTION_SERVICE');

export interface ITransactionService {
  runInTransaction<T>(fn: (tx: Prisma.TransactionClient) => Promise<T>): Promise<T>;
}

