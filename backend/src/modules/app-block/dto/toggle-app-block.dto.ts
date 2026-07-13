export class ToggleAppBlockDto {
  childId: string;
  packageName: string;
  appName: string;
  isBlocked: boolean; // Trạng thái chặn (true) hoặc mở khóa (false)
}