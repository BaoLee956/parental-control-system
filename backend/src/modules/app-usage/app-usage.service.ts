import { Injectable, ForbiddenException, Inject, forwardRef } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { AppUsage, AppUsageDocument } from './entities/app-usage.schema';
import { SyncAppUsageDto } from './dto/sync-app-usage.dto';
import { UsersService } from '../users/users.service';

@Injectable()
export class AppUsageService {
  constructor(
    @InjectModel(AppUsage.name) private appUsageModel: Model<AppUsageDocument>,
    @Inject(forwardRef(() => UsersService))
    private usersService: UsersService,
  ) {}

  // Hàm đồng bộ và cộng dồn thời gian sử dụng
  async syncUsage(childId: string, syncDto: SyncAppUsageDto) {
    const { deviceId, appName, packageName, usageDuration } = syncDto;
    
    // Ép kiểu ObjectId chuẩn xác
    const childObjectId = new Types.ObjectId(childId);
    const deviceObjectId = new Types.ObjectId(deviceId);

    // Xử lý thời gian: Đưa về đúng 00:00:00 của ngày hôm nay
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Kỹ thuật Upsert (Cập nhật hoặc Tạo mới) kết hợp $inc (Cộng dồn)
    return this.appUsageModel.findOneAndUpdate(
      {
        deviceId: deviceObjectId,
        childId: childObjectId,
        packageName: packageName,
        recordDate: today, // Tìm đúng dòng dữ liệu của ngày hôm nay
      },
      {
        $set: { appName: appName }, // Cập nhật tên phòng khi App đổi tên hiển thị
        $inc: { usageDuration: usageDuration }, // Cộng thêm số phút gửi lên vào tổng cũ
      },
      {
        new: true, // Trả về kết quả sau khi đã cộng xong
        upsert: true, // Vũ khí bí mật: Nếu tìm không thấy dòng nào thì tự động tạo mới!
      }
    ).exec();
  }

  async getDailyUsage(parentId: string, childId: string, dateString?: string) {
    // 1. Rào chắn bảo mật: Kiểm tra xem đứa trẻ này có thuộc về Phụ huynh không
    const children = await this.usersService.getChildrenByParentId(parentId);
    const childIds = children.map((child: any) => child._id.toString());

    if (!childIds.includes(childId)) {
      throw new ForbiddenException('Cảnh báo: Bạn không có quyền xem dữ liệu của đứa trẻ này!');
    }

    // 2. Xử lý bộ lọc thời gian: Nếu có gửi ngày lên thì dùng, không thì lấy hôm nay
    const queryDate = dateString ? new Date(dateString) : new Date();
    queryDate.setHours(0, 0, 0, 0); // Chuẩn hóa về 00:00:00 cho khớp với lúc lưu

    // 3. Lọc dữ liệu và Sắp xếp
    return this.appUsageModel.find({
      childId: new Types.ObjectId(childId),
      recordDate: queryDate,
    })
    .sort({ usageDuration: -1 }) // Tuyệt chiêu: Trả về App dùng nhiều nhất trên cùng (-1 là giảm dần)
    .exec();
  }
}