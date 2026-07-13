import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type AppBlockDocument = AppBlock & Document;

@Schema({ timestamps: true })
export class AppBlock {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  childId: Types.ObjectId;

  @Prop({ type: String, required: true })
  packageName: string;

  @Prop({ type: String, required: true })
  appName: string;

  // Trạng thái chặn (true là đang bị khóa, false là được phép dùng)
  @Prop({ type: Boolean, default: true })
  isBlocked: boolean;
}

export const AppBlockSchema = SchemaFactory.createForClass(AppBlock);

// Đánh Index gộp: Đảm bảo mỗi phần mềm chỉ có 1 luật chặn duy nhất trên 1 đứa trẻ
AppBlockSchema.index({ childId: 1, packageName: 1 }, { unique: true });