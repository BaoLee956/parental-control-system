import { Controller, Post, Body, Req, UseGuards, ForbiddenException } from '@nestjs/common';
import { LocationService } from './location.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('location')
@UseGuards(JwtAuthGuard)
export class LocationController {
  constructor(private readonly locationService: LocationService) {}

  // Trẻ em gửi tọa độ GPS lên Server
  @Post('sync')
  syncLocation(@Req() req, @Body() dto: { latitude: number; longitude: number }) {
    if (req.user.role !== 'child') {
      throw new ForbiddenException('Chỉ thiết bị của Trẻ em mới được phép đồng bộ vị trí.');
    }
    return this.locationService.syncLocation(req.user.userId, dto.latitude, dto.longitude);
  }

  // Phụ huynh tạo vùng an toàn (Ví dụ: Trường học, Nhà riêng)
  @Post('safe-zone')
  addSafeZone(
    @Req() req, 
    @Body() dto: { childId: string; name: string; latitude: number; longitude: number; radius: number }
  ) {
    if (req.user.role !== 'parent') {
      throw new ForbiddenException('Chỉ Phụ huynh mới được phép tạo vùng an toàn.');
    }
    return this.locationService.addSafeZone(req.user.userId, dto);
  }
}