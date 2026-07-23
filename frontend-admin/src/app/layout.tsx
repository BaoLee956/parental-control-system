import './globals.css'; // Dòng lệnh quan trọng nhất để nhúng CSS

export const metadata = {
  title: 'Parental Control Dashboard',
  description: 'Hệ thống giám sát và quản lý thiết bị gia đình',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}