import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppUsageService } from './app-usage.service';
import { AppUsageController } from './app-usage.controller';
import { AppUsage, AppUsageSchema } from './entities/app-usage.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: AppUsage.name, schema: AppUsageSchema }])
  ],
  controllers: [AppUsageController],
  providers: [AppUsageService],
})
export class AppUsageModule {}