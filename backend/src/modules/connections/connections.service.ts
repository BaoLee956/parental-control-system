import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ConnectionCode, ConnectionCodeDocument } from './entities/connection-code.schema';
import { UsersService } from '../users/users.service';

@Injectable()
export class ConnectionsService {
  constructor(
    @InjectModel(ConnectionCode.name) private connectionCodeModel: Model<ConnectionCodeDocument>,
    private usersService: UsersService,
  ) {}

  // 1. Dành cho Phụ huynh: Sinh mã 6 số ngẫu nhiên
  async generateCode(parentId: string): Promise<string> {
    // Random chuỗi 6 số từ 100000 đến 999999
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Đặt thời gian sống 15 phút
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 15);

    const newConnection = new this.connectionCodeModel({
      code,
      parentId,
      expiresAt,
    });

    await newConnection.save();
    return code;
  }

  // 2. Dành cho Trẻ em: Nhập mã để nối tài khoản
  async linkAccount(childId: string, code: string) {
    const connectionRecord = await this.connectionCodeModel.findOne({ code }).exec();

    // Nếu không tìm thấy mã (có thể do nhập sai hoặc mã đã quá 15 phút tự bị xóa)
    if (!connectionRecord) {
      throw new BadRequestException('Mã liên kết không hợp lệ hoặc đã hết hạn');
    }

    // Tiến hành nối ID phụ huynh vào tài khoản trẻ em
    await this.usersService.updateParent(childId, connectionRecord.parentId.toString());

    // Xóa mã đi để không bị sử dụng lại lần thứ 2
    await this.connectionCodeModel.deleteOne({ _id: connectionRecord._id }).exec();

    return { message: 'Liên kết tài khoản thành công!' };
  }
}