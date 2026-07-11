import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type DeviceDocument = Device & Document;

@Schema({ timestamps: true })
export class Device {
  @Prop({ type: String, required: true, trim: true })
  deviceName: string;

  @Prop({ type: String, required: true, enum: ['android', 'ios', 'windows', 'macos'] })
  deviceType: string;

  @Prop({ type: String, required: true, unique: true })
  macAddress: string;

  @Prop({ type: String, enum: ['online', 'offline', 'locked'], default: 'offline' })
  status: string;

  @Prop({ type: Date, default: Date.now })
  lastActive: Date;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  childId: Types.ObjectId;
}

export const DeviceSchema = SchemaFactory.createForClass(Device);