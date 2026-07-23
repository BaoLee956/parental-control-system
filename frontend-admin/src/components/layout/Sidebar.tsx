'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { LayoutDashboard, MonitorSmartphone, Shield, Map, LogOut } from 'lucide-react';
import { cn } from '../../lib/utils';

const menuItems = [
  { name: 'Tổng quan', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Thiết bị', href: '/dashboard/devices', icon: MonitorSmartphone },
  { name: 'Lá chắn an toàn', href: '/dashboard/shield', icon: Shield },
  { name: 'Vùng an toàn', href: '/dashboard/geofencing', icon: Map },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="glass-panel m-4 w-64 h-[calc(100vh-2rem)] flex flex-col justify-between shrink-0"
    >
      <div>
        <div className="flex items-center justify-center py-6 border-b border-white/10">
          <h1 className="text-2xl font-bold text-white tracking-widest uppercase drop-shadow-md">
            Parental
          </h1>
        </div>
        <nav className="flex flex-col gap-2 p-4 mt-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.name} href={item.href}>
                <div
                  className={cn(
                    'relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300',
                    isActive
                      ? 'bg-white/20 text-white shadow-lg'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  )}
                >
                  <item.icon className="w-5 h-5 z-10" />
                  <span className="font-medium z-10">{item.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="active-nav"
                      className="absolute left-0 w-1 h-8 bg-blue-400 rounded-r-full shadow-[0_0_8px_rgba(96,165,250,0.8)]"
                    />
                  )}
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-white/10">
        <button className="glass-button flex items-center gap-3 px-4 py-3 w-full text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded-xl transition-colors duration-300 border border-transparent hover:border-red-500/20">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Đăng xuất</span>
        </button>
      </div>
    </motion.aside>
  );
}
