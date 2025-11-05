import { Body, Controller, Get, Patch, Query } from '@nestjs/common';
import { PaginationDto } from '../../../common/dto/pagination.dto';
import { UsersService } from '../services/users.service';
import { BulkUpdateUserStatusesDto } from '../dto/bulk-update-status.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  getUsers(@Query() pagination: PaginationDto) {
    return this.usersService.getUsers(pagination);
  }

  @Patch('status')
  bulkUpdateStatuses(@Body() dto: BulkUpdateUserStatusesDto) {
    return this.usersService.bulkUpdateStatuses(dto);
  }
}


