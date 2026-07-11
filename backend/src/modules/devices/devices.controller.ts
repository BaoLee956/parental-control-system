import { Controller, Get, Post, Body, Req, UseGuards, ForbiddenException, Patch, Param } from '@nestjs/common';
import { DevicesService } from './devices.service';
import { CreateDeviceDto } from './dto/create-device.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('devices')
@UseGuards(JwtAuthGuard) // Bật khiên bảo vệ cho toàn bộ API Thiết bị
export class DevicesController {
  constructor(private readonly devicesService: DevicesService) {}

  // API Đăng ký thiết bị mới (Dành cho app của Trẻ em gọi lên)
  @Post()
  registerDevice(@Req() req, @Body() createDeviceDto: CreateDeviceDto) {
    const user = req.user; // Lấy thông tin đã giải mã từ Token
    
    // Chặn nghiêm ngặt, chỉ cho phép tài khoản Child đăng ký
    if (user.role !== 'child') {
      throw new ForbiddenException('Chỉ tài khoản Trẻ em mới được phép đăng ký thiết bị.');
    }

    // Gắn userId của người gọi làm childId để đảm bảo an toàn tuyệt đối
    return this.devicesService.registerDevice(user.userId, createDeviceDto);
  }

  // API Lấy danh sách thiết bị của bản thân
  @Get()
  getMyDevices(@Req() req) {
    const user = req.user;
    
    if (user.role !== 'child') {
      throw new ForbiddenException('Tính năng này đang dành cho Trẻ em. Phụ huynh sẽ có API xem riêng.');
    }

    return this.devicesService.getDevicesByChildId(user.userId);
  }

  @Get('children')
  getChildrenDevices(@Req() req) {
    const user = req.user;
    
    // Khóa chặt chỉ cho Parent truy cập
    if (user.role !== 'parent') {
      throw new ForbiddenException('Chỉ Phụ huynh mới được phép xem danh sách thiết bị của con.');
    }

    return this.devicesService.getChildrenDevices(user.userId);
  }

  // API Khóa thiết bị
  @Patch(':id/lock')
  lockDevice(@Req() req, @Param('id') deviceId: string) {
    const user = req.user;
    
    if (user.role !== 'parent') {
      throw new ForbiddenException('Chỉ Phụ huynh mới được phép ra lệnh khóa máy.');
    }

    // Truyền isLocked = true
    return this.devicesService.toggleDeviceLock(deviceId, user.userId, true);
  }

  // API Mở khóa thiết bị
  @Patch(':id/unlock')
  unlockDevice(@Req() req, @Param('id') deviceId: string) {
    const user = req.user;
    
    if (user.role !== 'parent') {
      throw new ForbiddenException('Chỉ Phụ huynh mới được phép ra lệnh mở máy.');
    }

    // Truyền isLocked = false
    return this.devicesService.toggleDeviceLock(deviceId, user.userId, false);
  }
}