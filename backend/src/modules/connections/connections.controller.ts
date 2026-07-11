import { Controller, Post, Body, Req, UseGuards, ForbiddenException } from '@nestjs/common';
import { ConnectionsService } from './connections.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('connections')
@UseGuards(JwtAuthGuard) // Bảo vệ mọi API trong file này
export class ConnectionsController {
  constructor(private readonly connectionsService: ConnectionsService) {}

  @Post('generate')
  async generateCode(@Req() req) {
    const user = req.user; // Thông tin lấy từ Token
    if (user.role !== 'parent') {
      throw new ForbiddenException('Chỉ tài khoản Phụ huynh mới được phép tạo mã.');
    }
    
    const code = await this.connectionsService.generateCode(user.userId);
    return { code, message: 'Mã có hiệu lực trong 15 phút' };
  }

  @Post('link')
  async linkAccount(@Req() req, @Body('code') code: string) {
    const user = req.user;
    if (user.role !== 'child') {
      throw new ForbiddenException('Chỉ tài khoản Trẻ em mới được phép nhập mã.');
    }

    return this.connectionsService.linkAccount(user.userId, code);
  }
}