import { Module, forwardRef } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppUsageService } from './app-usage.service';
import { AppUsageController } from './app-usage.controller';
import { AppUsage, AppUsageSchema } from './entities/app-usage.schema';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: AppUsage.name, schema: AppUsageSchema }]),
    forwardRef(() => UsersModule),
  ],
  controllers: [AppUsageController],
  providers: [AppUsageService],
})
export class AppUsageModule {}