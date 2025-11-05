import { Module } from '@nestjs/common';
import { GroupsController } from './controllers/groups.controller';
import { GroupsService } from './services/groups.service';
import { GroupsRepository } from './repositories/groups.repository';
import { UsersRepository } from '../users/repositories/users.repository';
import { GROUPS_REPOSITORY } from '../../types/repositories/groups.repository';
import { USERS_REPOSITORY } from '../../types/repositories/users.repository';

@Module({
  controllers: [GroupsController],
  providers: [
    GroupsService,
    { provide: GROUPS_REPOSITORY, useClass: GroupsRepository },
    { provide: USERS_REPOSITORY, useClass: UsersRepository }
  ]
})
export class GroupsModule {}


