import { Module, forwardRef } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppBlockService } from './app-block.service';
import { AppBlockController } from './app-block.controller';
import { AppBlock, AppBlockSchema } from './entities/app-block.schema';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: AppBlock.name, schema: AppBlockSchema }]),
    forwardRef(() => UsersModule), // Tích hợp an toàn UsersModule
  ],
  controllers: [AppBlockController],
  providers: [AppBlockService],
})
export class AppBlockModule {}