'use client';

import { Clock, Smartphone, ShieldAlert, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { api } from '../../../lib/api';

export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [stats, setStats] = useState({
    totalTime: '0h 0m',
    onlineDevices: 0,
    alerts: 1, // Mock
  });

  const [chartData, setChartData] = useState<any[]>([]);

  const [activities, setActivities] = useState([
    {
      id: 1,
      type: 'blocked',
      title: 'Truy cập trang web bị chặn',
      time: '10 phút trước',
      device: 'iPhone của Bi',
      color: 'bg-red-500',
      shadow: 'shadow-[0_0_10px_rgba(239,68,68,0.6)]'
    },
    {
      id: 2,
      type: 'new_device',
      title: 'Thiết bị mới kết nối',
      time: '2 giờ trước',
      device: 'iPad Pro',
      color: 'bg-emerald-500',
      shadow: 'shadow-[0_0_10px_rgba(16,185,129,0.6)]'
    },
    {
      id: 3,
      type: 'update',
      title: 'Cập nhật quy tắc giới hạn',
      time: 'Hôm qua 15:30',
      device: 'Quản trị viên',
      color: 'bg-blue-500',
      shadow: 'shadow-[0_0_10px_rgba(59,130,246,0.6)]'
    },
    {
      id: 4,
      type: 'report',
      title: 'Báo cáo tuần đã sẵn sàng',
      time: 'Hôm qua 08:00',
      device: 'Hệ thống',
      color: 'bg-purple-500',
      shadow: 'shadow-[0_0_10px_rgba(168,85,247,0.6)]'
    }
  ]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Bước 1: Lấy danh sách tài khoản con
        const childrenRes = await api.get('/users/children');
        const children = childrenRes.data;

        if (!children || children.length === 0) {
          setError('Chưa có tài khoản con nào được liên kết');
          setIsLoading(false);
          return;
        }

        // Bước 2: Lấy id của đứa trẻ đầu tiên làm mặc định
        const childId = children[0]._id || children[0].id;

        // Bước 3: Gọi song song API
        const [devicesRes, usageRes] = await Promise.all([
          api.get('/devices/children'),
          api.get(`/app-usage/dashboard/${childId}`)
        ]);

        const onlineDevices = Array.isArray(devicesRes.data) 
          ? devicesRes.data.filter((d: any) => d.status === 'online').length 
          : 0;

        const usageData = usageRes.data;

        // Format thời gian sử dụng
        let formattedTime = '0h 0m';
        if (typeof usageData?.totalTime === 'number') {
          // Giả sử backend trả về số phút
          const hours = Math.floor(usageData.totalTime / 60);
          const mins = usageData.totalTime % 60;
          formattedTime = `${hours}h ${mins}m`;
        } else if (typeof usageData?.totalTime === 'string') {
          formattedTime = usageData.totalTime;
        }

        setStats(prev => ({
          ...prev,
          totalTime: formattedTime || '0h 0m',
          onlineDevices: onlineDevices
        }));

        // Parse dữ liệu biểu đồ tuần (fallback về mock nếu backend chưa trả về đúng chuẩn)
        const weeklyData = usageData?.chartData || usageData?.weeklyStats || [
          { day: 'T2', percentage: 40, label: '2h' },
          { day: 'T3', percentage: 60, label: '3h' },
          { day: 'T4', percentage: 30, label: '1.5h' },
          { day: 'T5', percentage: 80, label: '4h' },
          { day: 'T6', percentage: 50, label: '2.5h' },
          { day: 'T7', percentage: 90, label: '4.5h' },
          { day: 'CN', percentage: 70, label: '3.5h' },
        ];
        
        setChartData(weeklyData);
        setIsLoading(false);
      } catch (err) {
        console.error('Lỗi khi fetch dashboard data:', err);
        setError('Có lỗi xảy ra khi tải dữ liệu từ máy chủ');
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (isLoading) {
    return (
      <div className="p-6 min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 min-h-screen flex items-center justify-center">
        <div className="bg-red-500/10 border border-red-500 text-red-500 px-6 py-4 rounded-xl backdrop-blur-md">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Widgets */}
        
        {/* Widget 1 */}
        <div className="glass-panel p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 flex items-center space-x-4 border border-white/10 bg-white/5 backdrop-blur-md">
          <div className="p-3 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/30">
            <Clock className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-gray-400 font-medium">Thời gian sử dụng</p>
            <h3 className="text-2xl font-bold text-white">{stats.totalTime}</h3>
          </div>
        </div>

        {/* Widget 2 */}
        <div className="glass-panel p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 flex items-center space-x-4 border border-white/10 bg-white/5 backdrop-blur-md">
          <div className="p-3 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30">
            <Smartphone className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-gray-400 font-medium">Thiết bị trực tuyến</p>
            <h3 className="text-2xl font-bold text-white">{stats.onlineDevices} Thiết bị</h3>
          </div>
        </div>

        {/* Widget 3 */}
        <div className="glass-panel p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 flex items-center space-x-4 border border-white/10 bg-white/5 backdrop-blur-md">
          <div className="p-3 rounded-full bg-gradient-to-br from-red-500 to-orange-500 text-white shadow-lg shadow-red-500/30">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-gray-400 font-medium">Cảnh báo an ninh</p>
            <h3 className="text-2xl font-bold text-white">{stats.alerts} Cảnh báo</h3>
          </div>
        </div>

        {/* Detailed Data Area */}
        
        {/* Left Block - Chart Data */}
        <div className="glass-panel p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 col-span-1 lg:col-span-2 border border-white/10 bg-white/5 backdrop-blur-md">
          <h2 className="text-xl font-semibold text-white mb-6">Mức độ sử dụng trong tuần</h2>
          <div className="h-64 flex items-end justify-between gap-4">
            {chartData.map((item, index) => (
              <div 
                key={index} 
                className="flex-1 bg-gradient-to-t from-blue-600 to-cyan-400 rounded-t-md hover:brightness-125 hover:-translate-y-1 transition-all cursor-pointer relative group"
                style={{ height: `${item.percentage || 10}%` }}
              >
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                  {item.label || `${item.percentage}%`}
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-sm text-gray-400 font-medium px-2">
            {chartData.map((item, index) => (
              <span key={`day-${index}`}>{item.day}</span>
            ))}
          </div>
        </div>

        {/* Right Block - Recent Activity List */}
        <div className="glass-panel p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 col-span-1 lg:col-span-1 border border-white/10 bg-white/5 backdrop-blur-md">
          <h2 className="text-xl font-semibold text-white mb-6">Hoạt động gần đây</h2>
          <div className="space-y-6 relative">
            {/* Timeline line */}
            <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-white/10"></div>
            
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-4 relative z-10">
                <div className={`w-4 h-4 mt-1 rounded-full ${activity.color} ${activity.shadow} border-4 border-[#0f172a]`}></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">{activity.title}</p>
                  <p className="text-xs text-gray-400 mt-1">{activity.time} &bull; {activity.device}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
