import { Module, forwardRef } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { LocationService } from './location.service';
import { LocationController } from './location.controller';
import { LocationRecord, LocationRecordSchema } from './entities/location-record.schema';
import { SafeZone, SafeZoneSchema } from './entities/safe-zone.schema';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: LocationRecord.name, schema: LocationRecordSchema },
      { name: SafeZone.name, schema: SafeZoneSchema },
    ]),
    forwardRef(() => UsersModule),
  ],
  controllers: [LocationController],
  providers: [LocationService],
})
export class LocationModule {}