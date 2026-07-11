export class CreateUserDto {
  email: string;
  password?: string; // Mật khẩu thô do người dùng nhập từ giao diện
  fullName: string;
  role?: 'parent' | 'child';
}