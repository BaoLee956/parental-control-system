import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ConnectionCodeDocument = ConnectionCode & Document;

@Schema({ timestamps: true })
export class ConnectionCode {
  @Prop({ type: String, required: true, unique: true })
  code: string;

  // ID của Phụ huynh đã tạo ra mã này
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  parentId: Types.ObjectId;

  // Tuyệt chiêu của MongoDB: Đặt expires='15m', 
  // hệ thống database sẽ tự động xóa document này sau 15 phút!
  @Prop({ type: Date, required: true, expires: '15m' }) 
  expiresAt: Date;
}

export const ConnectionCodeSchema = SchemaFactory.createForClass(ConnectionCode);