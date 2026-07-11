import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { AppUsage, AppUsageDocument } from './entities/app-usage.schema';
import { SyncAppUsageDto } from './dto/sync-app-usage.dto';

@Injectable()
export class AppUsageService {
  constructor(
    @InjectModel(AppUsage.name) private appUsageModel: Model<AppUsageDocument>,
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
}