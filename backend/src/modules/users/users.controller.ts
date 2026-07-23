import { Controller, Get, Post, Body, Param, UseGuards, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/decorators/roles.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  // API lấy thông tin cá nhân của người đang cầm Token
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Get('me')
  @Roles('parent', 'child')
  getProfile(@Req() req) {
    // req.user chính là dữ liệu mà file jwt.strategy.ts đã giải mã ra từ Token
    return req.user;
  }

  // Bỏ dấu cộng (+) trước id vì MongoDB dùng chuỗi String làm ID
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }
}