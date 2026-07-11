import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User, UserDocument } from './entities/user.schema';

@Injectable()
export class UsersService {
  constructor(
    // Inject Model MongoDB vào Service để tương tác lệnh gán/đọc dữ liệu
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const { email, password, fullName, role } = createUserDto;

    // 1. Kiểm tra tài khoản Email đã tồn tại hay chưa
    const existingUser = await this.userModel.findOne({ email }).exec();
    if (existingUser) {
      throw new ConflictException('Email này đã được đăng ký trên hệ thống');
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // 2. Tạo đối tượng Document mới (Tạm thời lưu pass thô, bước Auth sau ta sẽ hash bảo mật)
    const createdUser = new this.userModel({
      email,
      passwordHash: hashedPassword, 
      fullName,
      role,
    });

    // 3. Lưu xuống cơ sở dữ liệu MongoDB
    return createdUser.save();
  }

  async findAll(): Promise<User[]> {
    return this.userModel.find().select('-passwordHash').exec(); // Không trả về mật khẩu khi lấy danh sách
  }

  async findOne(id: string): Promise<User> {
    const user = await this.userModel.findById(id).select('-passwordHash').exec();
    if (!user) {
      throw new NotFoundException('Không tìm thấy người dùng yêu cầu');
    }
    return user;
  }

  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ email }).exec();
  }

  // Cập nhật ID của phụ huynh vào tài khoản trẻ em
  async updateParent(childId: string, parentId: string): Promise<User> {
    return this.userModel.findByIdAndUpdate(
      childId, 
      { parentId }, 
      { returnDocument: 'after' } // Trả về dữ liệu mới sau khi update
    ).exec();
  }

  // Lấy danh sách tài khoản con dựa vào ID của Phụ huynh
  async getChildrenByParentId(parentId: string): Promise<User[]> {
    return this.userModel.find({ parentId }).exec();
  }
}