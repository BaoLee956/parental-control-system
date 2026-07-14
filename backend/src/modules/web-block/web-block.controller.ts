import { Controller, Post, Get, Body, Req, UseGuards, ForbiddenException } from '@nestjs/common';
import { WebBlockService } from './web-block.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('web-block')
@UseGuards(JwtAuthGuard)
export class WebBlockController {
  constructor(private readonly webBlockService: WebBlockService) {}

  // API dành cho Phụ huynh: Bật/Tắt chặn một trang web
  @Post('toggle')
  toggleWebBlock(
    @Req() req,
    @Body() dto: { childId: string; domain: string; customMessage?: string; isBlocked: boolean }
  ) {
    const user = req.user;

    if (user.role !== 'parent') {
      throw new ForbiddenException('Chỉ Phụ huynh mới được phép thực hiện chức năng chặn trang web.');
    }

    return this.webBlockService.toggleWebBlock(user.userId, dto);
  }

  // API dành cho Thiết bị của Trẻ: Đồng bộ danh sách trang web bị chặn
  @Get('sync')
  syncBlockedWebsites(@Req() req) {
    const user = req.user;

    if (user.role !== 'child') {
      throw new ForbiddenException('Chỉ thiết bị của Trẻ em mới được phép đồng bộ danh sách web bị chặn.');
    }

    return this.webBlockService.getBlockedWebsites(user.userId);
  }
}