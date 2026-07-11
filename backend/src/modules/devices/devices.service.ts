import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Device, DeviceDocument } from './entities/device.schema';
import { CreateDeviceDto } from './dto/create-device.dto';
import { UsersService } from '../users/users.service';

@Injectable()
export class DevicesService {
  constructor(
    @InjectModel(Device.name) private deviceModel: Model<DeviceDocument>,
    private usersService: UsersService,
  ) {}

  // 1. Đăng ký hoặc cập nhật thiết bị cho Trẻ em
  async registerDevice(childId: string, createDeviceDto: CreateDeviceDto): Promise<Device> {
    const { macAddress } = createDeviceDto;
    const childObjectId = new Types.ObjectId(childId);
    // Tìm xem thiết bị vật lý này đã từng được lưu trong DB chưa
    const existingDevice = await this.deviceModel.findOne({ macAddress }).exec();

    if (existingDevice) {
      // Nếu đã có, chỉ cần cập nhật lại trạng thái thành online và đổi chủ sở hữu (nếu cần)
      existingDevice.childId = childObjectId as any;
      existingDevice.status = 'online';
      existingDevice.lastActive = new Date();
      existingDevice.deviceName = createDeviceDto.deviceName;
      existingDevice.deviceType = createDeviceDto.deviceType;
      
      return existingDevice.save();
    }

    // Nếu là thiết bị mới hoàn toàn, tạo mới và lưu vào DB
    const newDevice = new this.deviceModel({
      ...createDeviceDto,
      childId: childObjectId,
      status: 'online',
    });

    return newDevice.save();
  }

  // 2. Lấy danh sách toàn bộ thiết bị của một tài khoản Trẻ em
  async getDevicesByChildId(childId: string): Promise<Device[]> {
    return this.deviceModel.find({ childId }).sort({ lastActive: -1 }).exec();
  }

  async getChildrenDevices(parentId: string) {
    const children = await this.usersService.getChildrenByParentId(parentId);

    if (!children || children.length === 0) {
      return []; 
    }

    const childIds = children.map((child: any) => new Types.ObjectId(child._id.toString()));
    const devices = await this.deviceModel
      .find({ childId: { $in: childIds } })
      .populate('childId', 'fullName email') 
      .sort({ lastActive: -1 })
      .exec();
    return devices;
  }

  async toggleDeviceLock(deviceId: string, parentId: string, isLocked: boolean): Promise<Device> {
    // 1. Tìm thiết bị trong Database
    const device = await this.deviceModel.findById(deviceId).exec();
    if (!device) {
      throw new NotFoundException('Không tìm thấy thiết bị này trong hệ thống.');
    }

    // 2. Lấy danh sách ID các con của vị Phụ huynh này
    const children = await this.usersService.getChildrenByParentId(parentId);
    const childIds = children.map((child: any) => child._id.toString());

    // 3. Rào chắn bảo mật: Kiểm tra xem thiết bị có thuộc về con của họ không
    if (!childIds.includes(device.childId.toString())) {
      throw new ForbiddenException('Cảnh báo: Bạn không có quyền điều khiển thiết bị của người khác!');
    }

    // 4. Cập nhật trạng thái
    device.status = isLocked ? 'locked' : 'online';
    return device.save();
  }
}