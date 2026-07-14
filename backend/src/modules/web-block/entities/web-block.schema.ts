import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type WebBlockDocument = WebBlock & Document;

@Schema({ timestamps: true })
export class WebBlock {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  childId: Types.ObjectId;

  // Lưu domain (tên miền) trang web, ví dụ: "facebook.com"
  @Prop({ type: String, required: true, lowercase: true, trim: true })
  domain: string;

  // Lời nhắn của Phụ huynh gửi tới con khi trang bị chặn
  @Prop({ type: String, default: 'Trang web này đã bị chặn bởi bố mẹ.' })
  customMessage: string;

  @Prop({ type: Boolean, default: true })
  isBlocked: boolean;
}

export const WebBlockSchema = SchemaFactory.createForClass(WebBlock);

// Đảm bảo một domain chỉ có một trạng thái chặn duy nhất trên mỗi trẻ
WebBlockSchema.index({ childId: 1, domain: 1 }, { unique: true });