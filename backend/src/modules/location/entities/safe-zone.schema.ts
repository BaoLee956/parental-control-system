import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type SafeZoneDocument = SafeZone & Document;

@Schema({ timestamps: true })
export class SafeZone {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  childId: Types.ObjectId;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  latitude: number;

  @Prop({ required: true })
  longitude: number;

  @Prop({ required: true, default: 500 })
  radius: number; 
}

export const SafeZoneSchema = SchemaFactory.createForClass(SafeZone);