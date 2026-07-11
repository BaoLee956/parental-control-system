export class SyncAppUsageDto {
  deviceId: string;
  appName: string;
  packageName: string;
  usageDuration: number; // Số phút vừa dùng trong phiên này (Ví dụ: 5 phút)
}