import { Injectable, ForbiddenException, Inject, forwardRef } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { AppBlock, AppBlockDocument } from './entities/app-block.schema';
import { ToggleAppBlockDto } from './dto/toggle-app-block.dto';
import { UsersService } from '../users/users.service';

@Injectable()
export class AppBlockService {
  constructor(
    @InjectModel(AppBlock.name) private appBlockModel: Model<AppBlockDocument>,
    @Inject(forwardRef(() => UsersService)) private usersService: UsersService,
  ) {}

  async toggleBlock(parentId: string, dto: ToggleAppBlockDto) {
    // 1. Bảo mật: Xác minh quyền của Phụ huynh
    const children = await this.usersService.getChildrenByParentId(parentId);
    const childIds = children.map((child: any) => child._id.toString());

    if (!childIds.includes(dto.childId)) {
      throw new ForbiddenException('Bạn không có quyền quản lý thiết bị của trẻ này.');
    }

    // 2. Kỹ thuật Upsert: Thêm mới hoặc Cập nhật luật chặn
    return this.appBlockModel.findOneAndUpdate(
      {
        childId: new Types.ObjectId(dto.childId),
        packageName: dto.packageName,
      },
      {
        $set: {
          appName: dto.appName,
          isBlocked: dto.isBlocked,
        },
      },
      {
        returnDocument: 'after',
        upsert: true,
      }
    ).exec();
  }

  async getBlockedApps(childId: string) {
    return this.appBlockModel.find({
      childId: new Types.ObjectId(childId),
      isBlocked: true, // Chỉ lấy những ứng dụng đang bị cấm
    })
    // Tuyệt chiêu select: Chỉ trả về đúng 2 cột cần thiết, bỏ đi _id và các trường khác
    .select('packageName appName -_id') 
    .exec();
  }
}