import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { ConnectionsModule } from './modules/connections/connections.module';
import { DevicesModule } from './modules/devices/devices.module';
import { AppUsageModule } from './modules/app-usage/app-usage.module';
import { AppBlockModule } from './modules/app-block/app-block.module';
import { WebBlockModule } from './modules/web-block/web-block.module';
import { LocationModule } from './modules/location/location.module';
import databaseConfig from './config/database.config';

@Module({
  imports: [
    // Khởi tạo Module quản lý biến môi trường toàn cục
    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig],
    }),
    
    // Kết nối MongoDB an toàn thông qua ConfigService
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('database.uri'),
      }),
      inject: [ConfigService],
    }),
    
    UsersModule,
    
    AuthModule,
    
    ConnectionsModule,
    
    DevicesModule,
    
    AppUsageModule,
    
    AppBlockModule,
    
    WebBlockModule,
    
    LocationModule,
  ],
})
export class AppModule {}