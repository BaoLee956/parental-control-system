import { Controller, Post, Body, Req, UseGuards, ForbiddenException } from '@nestjs/common';
import { AppUsageService } from './app-usage.service';
import { SyncAppUsageDto } from './dto/sync-app-usage.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('app-usage')
@UseGuards(JwtAuthGuard)
export class AppUsageController {
  constructor(private readonly appUsageService: AppUsageService) {}

  @Post('sync')
  syncUsage(@Req() req, @Body() syncDto: SyncAppUsageDto) {
    const user = req.user;
    
    // Chỉ App cài trên máy Trẻ em mới được quyền báo cáo số liệu
    if (user.role !== 'child') {
      throw new ForbiddenException('Chỉ thiết bị của Trẻ em mới được phép đồng bộ thời gian sử dụng.');
    }

    return this.appUsageService.syncUsage(user.userId, syncDto);
  }
}