import { Injectable, ForbiddenException, Inject, forwardRef } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { WebBlock, WebBlockDocument } from './entities/web-block.schema';
import { UsersService } from '../users/users.service';

@Injectable()
export class WebBlockService {
  constructor(
    @InjectModel(WebBlock.name) private webBlockModel: Model<WebBlockDocument>,
    @Inject(forwardRef(() => UsersService)) private usersService: UsersService,
  ) {}

  // 1. Phụ huynh thêm/cập nhật trang web vào danh sách chặn (Upsert)
  async toggleWebBlock(parentId: string, dto: { childId: string; domain: string; customMessage?: string; isBlocked: boolean }) {
    // Bảo mật: Xác thực quyền của Phụ huynh đối với đứa trẻ
    const children = await this.usersService.getChildrenByParentId(parentId);
    const childIds = children.map((child: any) => child._id.toString());

    if (!childIds.includes(dto.childId)) {
      throw new ForbiddenException('Bạn không có quyền quản lý cấu hình của đứa trẻ này.');
    }

    // Làm sạch domain (loại bỏ http://, https://, www. nếu có)
    const cleanDomain = dto.domain
      .replace(/^(https?:\/\/)?(www\.)?/, '')
      .split('/')[0]
      .toLowerCase();

    return this.webBlockModel.findOneAndUpdate(
      {
        childId: new Types.ObjectId(dto.childId),
        domain: cleanDomain,
      },
      {
        $set: {
          customMessage: dto.customMessage || 'Trang web này đã bị chặn bởi bố mẹ.',
          isBlocked: dto.isBlocked,
        },
      },
      {
        returnDocument: 'after',
        upsert: true,
      }
    ).exec();
  }

  // 2. Thiết bị của Trẻ em gọi lên để lấy danh sách tên miền bị chặn
  async getBlockedWebsites(childId: string) {
    return this.webBlockModel.find({
      childId: new Types.ObjectId(childId),
      isBlocked: true,
    })
    .select('domain customMessage -_id')
    .exec();
  }
}