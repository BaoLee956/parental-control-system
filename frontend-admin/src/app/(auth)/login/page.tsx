'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Mail, Lock } from 'lucide-react';
import { api } from '../../../lib/api';

export default function LoginPage() {
  const router = useRouter();
  
  // Quản lý các trạng thái của form
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Hàm xử lý khi submit form
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); // Ngăn hành vi reload trang mặc định
    
    setIsLoading(true);
    setError('');

    try {
      const res = await api.post('/auth/login', { email, password });
      
      // Nếu đăng nhập thành công và có token
      if (res.data && res.data.access_token) {
        // Kiểm tra role của user
        const role = res.data.user?.role || res.data.role;
        
        if (role === 'child') {
          // Từ chối quyền truy cập của trẻ em
          setError('Tài khoản của trẻ em không có quyền truy cập Bảng điều khiển dành cho Phụ huynh!');
        } else {
          // Lưu token vào localStorage (dành cho parent/admin)
          localStorage.setItem('access_token', res.data.access_token);
          
          // Chuyển hướng người dùng sang trang /dashboard
          router.push('/dashboard');
        }
      } else {
        setError('Lỗi: Không nhận được Token từ máy chủ.');
      }
    } catch (err: any) {
      // Bắt lỗi từ server hoặc các lỗi mạng
      setError(
        err.response?.data?.message || 'Email hoặc mật khẩu không chính xác'
      );
    } finally {
      // Dù thành công hay thất bại cũng tắt trạng thái loading
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-900 p-4 relative overflow-hidden">
      {/* Các hình tròn làm điểm nhấn nền để hiệu ứng kính (glassmorphism) nổi bật hơn */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="glass-panel w-full max-w-md p-8 md:p-10 relative z-10"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-2">
            Đăng nhập hệ thống
          </h1>
          <p className="text-white/60 text-sm">
            Chào mừng bạn trở lại, vui lòng đăng nhập để tiếp tục
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-4">
            {/* Input Email */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-white/50 group-focus-within:text-blue-400 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <input
                type="email"
                placeholder="Địa chỉ Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl outline-none text-white placeholder:text-white/40 focus:border-blue-400/50 focus:bg-white/10 transition-all duration-300 disabled:opacity-50"
                required
              />
            </div>

            {/* Input Password */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-white/50 group-focus-within:text-blue-400 transition-colors">
                <Lock className="w-5 h-5" />
              </div>
              <input
                type="password"
                placeholder="Mật khẩu"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl outline-none text-white placeholder:text-white/40 focus:border-blue-400/50 focus:bg-white/10 transition-all duration-300 disabled:opacity-50"
                required
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="checkbox" 
                disabled={isLoading}
                className="w-4 h-4 rounded border-white/20 bg-white/5 text-blue-500 focus:ring-blue-500/50 focus:ring-offset-0 disabled:opacity-50" 
              />
              <span className="text-white/70">Ghi nhớ đăng nhập</span>
            </label>
            <Link href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
              Quên mật khẩu?
            </Link>
          </div>

          {/* Khối hiển thị thông báo lỗi */}
          {error && (
            <div className="text-red-500 text-sm font-medium text-center bg-red-500/10 py-2 rounded-lg border border-red-500/20">
              {error}
            </div>
          )}

          {/* Nút Đăng nhập */}
          <button
            type="submit"
            disabled={isLoading}
            className="glass-button w-full py-3 rounded-xl font-bold text-white transition-all duration-300 hover:bg-white/10 border border-transparent hover:border-white/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(59,130,246,0.1)]"
          >
            {isLoading ? 'Đang xử lý...' : 'Đăng nhập'}
          </button>
        </form>

        {/* Link Đăng ký */}
        <div className="mt-8 text-center text-sm text-white/60">
          Chưa có tài khoản?{' '}
          <Link href="/register" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
            Đăng ký ngay
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
