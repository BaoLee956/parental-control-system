import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  // 1. Kiểm tra tài khoản và mật khẩu
  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findByEmail(email);
    
    if (user && await bcrypt.compare(pass, user.passwordHash)) {
      // Tách passwordHash ra để tránh trả về client
      const { passwordHash, ...result } = user.toObject();
      return result;
    }
    return null;
  }

  // 2. Tạo mã token JWT khi đăng nhập thành công
  async login(user: any) {
    const payload = { 
      sub: user._id, 
      email: user.email, 
      role: user.role,
      fullName: user.fullName 
    };
    
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user._id,
        email: user.email,
        fullName: user.fullName,
        role: user.role
      }
    };
  }
}