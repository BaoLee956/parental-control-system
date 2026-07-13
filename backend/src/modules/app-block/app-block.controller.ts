import { Controller, Post, Body, Req, UseGuards, ForbiddenException, Get } from '@nestjs/common';
import { AppBlockService } from './app-block.service';
import { ToggleAppBlockDto } from './dto/toggle-app-block.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('app-block')
@UseGuards(JwtAuthGuard)
export class AppBlockController {
  constructor(private readonly appBlockService: AppBlockService) {}

  @Post('toggle')
  toggleBlock(@Req() req, @Body() toggleDto: ToggleAppBlockDto) {
    const user = req.user;
    
    if (user.role !== 'parent') {
      throw new ForbiddenException('Chỉ Phụ huynh mới được phép thiết lập luật chặn ứng dụng.');
    }

    return this.appBlockService.toggleBlock(user.userId, toggleDto);
  }

  @Get('sync')
  getBlockedApps(@Req() req) {
    const user = req.user;
    
    // Đảm bảo chỉ có ứng dụng của trẻ em mới được kéo danh sách này
    if (user.role !== 'child') {
      throw new ForbiddenException('Chỉ thiết bị của Trẻ em mới được phép đồng bộ danh sách chặn.');
    }

    return this.appBlockService.getBlockedApps(user.userId);
  }
}