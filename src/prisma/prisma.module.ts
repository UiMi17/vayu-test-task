import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { TransactionService } from '../common/services/transaction.service';
import { TRANSACTION_SERVICE } from '../types/services/transaction.service';

@Global()
@Module({
  providers: [
    PrismaService,
    { provide: TRANSACTION_SERVICE, useClass: TransactionService }
  ],
  exports: [PrismaService, TRANSACTION_SERVICE]
})
export class PrismaModule {}


