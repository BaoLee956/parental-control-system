import { Controller, Post, Body, Req, UseGuards, ForbiddenException, Get, Param, Query } from '@nestjs/common';
import { AppUsageService } from './app-usage.service';
import { SyncAppUsageDto } from './dto/sync-app-usage.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/decorators/roles.guard';

@Controller('app-usage')
@UseGuards(JwtAuthGuard)
export class AppUsageController {
  constructor(private readonly appUsageService: AppUsageService) {}

  @Post('sync')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('parent', 'child')
  syncUsage(@Req() req, @Body() syncDto: SyncAppUsageDto) {
    const user = req.user;
    
    // Chỉ App cài trên máy Trẻ em mới được quyền báo cáo số liệu
    if (user.role !== 'child') {
      throw new ForbiddenException('Chỉ thiết bị của Trẻ em mới được phép đồng bộ thời gian sử dụng.');
    }

    return this.appUsageService.syncUsage(user.userId, syncDto);
  }

  @Get('daily/:childId')
  getDailyUsage(
    @Req() req,
    @Param('childId') childId: string, 
    @Query('date') date: string 
  ) {
    const user = req.user;
    
    if (user.role !== 'parent') {
      throw new ForbiddenException('Chỉ Phụ huynh mới được phép xem báo cáo.');
    }

    return this.appUsageService.getDailyUsage(user.userId, childId, date);
  }

  @Get('dashboard/:childId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('parent')
  getDashboardStats(
    @Req() req,
    @Param('childId') childId: string, 
  ) {
    const user = req.user;
    
    if (user.role !== 'parent') {
      throw new ForbiddenException('Chỉ Phụ huynh mới được phép xem bảng điều khiển tổng hợp.');
    }

    return this.appUsageService.getDashboardStats(user.userId, childId);
  }
}