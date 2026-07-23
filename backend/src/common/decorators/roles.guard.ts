import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from './roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // 1. Lấy danh sách các quyền được phép từ Decorator @Roles
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    // Nếu API không gắn nhãn @Roles, mặc định cho phép đi qua
    if (!requiredRoles) {
      return true;
    }

    // 2. Lấy thông tin user đã được giải mã từ Token (nhờ JwtAuthGuard chạy trước đó)
    const { user } = context.switchToHttp().getRequest();

    if (!user || !user.role) {
      throw new ForbiddenException('Không tìm thấy thông tin phân quyền của người dùng!');
    }

    // 3. Kiểm tra xem role của user có nằm trong danh sách cho phép không
    const hasRole = requiredRoles.some((role) => user.role === role);
    
    if (!hasRole) {
      throw new ForbiddenException('Tài khoản của bạn không có quyền thực hiện hành động này!');
    }

    return true;
  }
}