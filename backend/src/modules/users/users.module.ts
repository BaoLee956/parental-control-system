import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User, UserSchema } from './entities/user.schema';

@Module({
  imports: [
    // Đăng ký model User vào phân hệ Mongoose cục bộ
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
  ],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], // Xuất dữ liệu để phân hệ Auth (Đăng nhập) có thể dùng lại sau này
})
export class UsersModule {}