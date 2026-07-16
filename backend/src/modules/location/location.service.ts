import { Injectable, ForbiddenException, Inject, forwardRef } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { LocationRecord, LocationRecordDocument } from './entities/location-record.schema';
import { SafeZone, SafeZoneDocument } from './entities/safe-zone.schema';
import { UsersService } from '../users/users.service';

@Injectable()
export class LocationService {
  constructor(
    @InjectModel(LocationRecord.name) private locationRecordModel: Model<LocationRecordDocument>,
    @InjectModel(SafeZone.name) private safeZoneModel: Model<SafeZoneDocument>,
    @Inject(forwardRef(() => UsersService)) private usersService: UsersService,
  ) {}

  // Công thức Haversine: Tính khoảng cách (mét) giữa 2 tọa độ
  private calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371e3; // Bán kính Trái Đất (tính bằng mét)
    const phi1 = (lat1 * Math.PI) / 180;
    const phi2 = (lat2 * Math.PI) / 180;
    const deltaPhi = ((lat2 - lat1) * Math.PI) / 180;
    const deltaLambda = ((lon2 - lon1) * Math.PI) / 180;

    const a = Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
              Math.cos(phi1) * Math.cos(phi2) *
              Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c; 
  }

  // 1. API cho Trẻ em: Gửi tọa độ & Kiểm tra vùng an toàn
  async syncLocation(childId: string, lat: number, lon: number) {
    // Lưu lịch sử vị trí mới nhất
    await this.locationRecordModel.create({
      childId: new Types.ObjectId(childId),
      latitude: lat,
      longitude: lon,
    });

    // Lấy danh sách vùng an toàn của trẻ này
    const safeZones = await this.safeZoneModel.find({ childId: new Types.ObjectId(childId) });
    const warnings = [];

    // Quét từng vùng an toàn để đo khoảng cách
    for (const zone of safeZones) {
      const distance = this.calculateDistance(lat, lon, zone.latitude, zone.longitude);
      
      // Nếu khoảng cách lớn hơn bán kính cho phép => Trẻ đã ra khỏi vùng
      if (distance > zone.radius) {
        warnings.push(`Cảnh báo: Đã ra khỏi vùng ${zone.name}. Khoảng cách hiện tại: ${Math.round(distance)}m`);
      }
    }

    return { 
      message: 'Đã đồng bộ vị trí',
      alerts: warnings // Nếu mảng alerts có dữ liệu, thiết bị con sẽ gửi Notification cho Phụ huynh
    };
  }

  // 2. API cho Phụ huynh: Thiết lập Vùng an toàn mới
  async addSafeZone(parentId: string, dto: { childId: string; name: string; latitude: number; longitude: number; radius: number }) {
    const children = await this.usersService.getChildrenByParentId(parentId);
    const childIds = children.map((c: any) => c._id.toString());
    
    if (!childIds.includes(dto.childId)) {
      throw new ForbiddenException('Bạn không có quyền quản lý thiết bị này.');
    }

    return this.safeZoneModel.create({
      childId: new Types.ObjectId(dto.childId),
      name: dto.name,
      latitude: dto.latitude,
      longitude: dto.longitude,
      radius: dto.radius,
    });
  }
}