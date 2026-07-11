import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DevicesService } from './devices.service';
import { DevicesController } from './devices.controller';
import { Device, DeviceSchema } from './entities/device.schema';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Device.name, schema: DeviceSchema }]),
    UsersModule, // Import để tương tác với dữ liệu User
  ],
  controllers: [DevicesController],
  providers: [DevicesService],
  exports: [DevicesService], // Export để các module khác có thể sử dụng nếu cần
})
export class DevicesModule {}