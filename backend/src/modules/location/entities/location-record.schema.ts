import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type LocationRecordDocument = LocationRecord & Document;

@Schema({ timestamps: true })
export class LocationRecord {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  childId: Types.ObjectId;

  @Prop({ required: true })
  latitude: number;

  @Prop({ required: true })
  longitude: number;
}

export const LocationRecordSchema = SchemaFactory.createForClass(LocationRecord);