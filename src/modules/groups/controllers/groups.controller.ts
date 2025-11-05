import { Controller, Get, HttpCode, Param, ParseIntPipe, Patch, Query } from '@nestjs/common';
import { PaginationDto } from '../../../common/dto/pagination.dto';
import { GroupsService } from '../services/groups.service';

@Controller('groups')
export class GroupsController {
  constructor(private readonly groupsService: GroupsService) {}

  @Get()
  getGroups(@Query() pagination: PaginationDto) {
    return this.groupsService.getGroups(pagination);
  }

  @Patch(':groupId/users/:userId')
  @HttpCode(204)
  async removeUserFromGroup(
    @Param('groupId', ParseIntPipe) groupId: number,
    @Param('userId', ParseIntPipe) userId: number
  ) {
    await this.groupsService.removeUserFromGroup(groupId, userId);
    return;
  }
}


