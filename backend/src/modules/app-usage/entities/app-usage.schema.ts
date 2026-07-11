import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type AppUsageDocument = AppUsage & Document;

@Schema({ timestamps: true })
export class AppUsage {
  @Prop({ type: Types.ObjectId, ref: 'Device', required: true })
  deviceId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  childId: Types.ObjectId;

  @Prop({ type: String, required: true })
  appName: string;

  @Prop({ type: String, required: true })
  packageName: string;

  // Thời gian sử dụng tính bằng phút
  @Prop({ type: Number, required: true, default: 0 })
  usageDuration: number;

  // Ngày ghi nhận số liệu (Lưu ý: Luôn chuẩn hóa về 00:00:00 của ngày đó)
  @Prop({ type: Date, required: true })
  recordDate: Date;
}

export const AppUsageSchema = SchemaFactory.createForClass(AppUsage);

// Đánh Index gộp để tăng tốc độ tìm kiếm và đảm bảo mỗi app chỉ có 1 bản ghi mỗi ngày trên 1 máy
AppUsageSchema.index({ deviceId: 1, recordDate: 1, packageName: 1 }, { unique: true });