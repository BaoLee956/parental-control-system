import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private configService: ConfigService) {
    super({
      // 1. Chỉ định cách lấy Token từ Request (lấy từ Header Authorization dưới dạng Bearer Token)
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      // 2. Không bỏ qua việc kiểm tra hạn sử dụng của Token
      ignoreExpiration: false,
      // 3. Cung cấp chìa khóa bí mật để giải mã
      secretOrKey: configService.get<string>('JWT_SECRET'),
    });
  }

  // Nếu giải mã thành công, NestJS sẽ tự động gọi hàm này và gắn kết quả vào biến req.user
  async validate(payload: any) {
    return { 
      userId: payload.sub, 
      email: payload.email, 
      role: payload.role,
      fullName: payload.fullName 
    };
  }
}