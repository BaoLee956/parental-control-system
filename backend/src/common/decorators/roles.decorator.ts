import { SetMetadata } from '@nestjs/common';

// Khóa 'roles' sẽ được dùng để lưu trữ danh sách các quyền được phép truy cập
export const ROLES_KEY = 'roles';

// Decorator này nhận vào một mảng các string (ví dụ: 'parent', 'admin')
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);