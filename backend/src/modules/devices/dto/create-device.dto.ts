export class CreateDeviceDto {
  deviceName: string;
  deviceType: string; // Sẽ là 'android', 'ios', 'windows', hoặc 'macos'
  macAddress: string;
}