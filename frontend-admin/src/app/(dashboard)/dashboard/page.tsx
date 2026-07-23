import React from 'react';

export default function DashboardIndexPage() {
  return (
    <div className="glass-panel h-full w-full flex flex-col items-center justify-center p-8 text-center space-y-6">
      <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 drop-shadow-sm">
        Chào mừng đến với Bảng Điều Khiển
      </h1>
      <p className="text-xl text-white/70 font-medium">
        Giao diện Antigravity đã sẵn sàng
      </p>
    </div>
  );
}
