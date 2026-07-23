'use client';

import { motion } from 'framer-motion';
import { Search, Bell, User } from 'lucide-react';

export function Header() {
  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
      className="glass-panel h-20 mt-4 mr-4 mb-4 flex items-center justify-between px-6 shrink-0"
    >
      <div className="flex items-center w-full max-w-md bg-white/5 rounded-full px-4 py-2 border border-white/10 focus-within:border-white/30 focus-within:bg-white/10 transition-all duration-300">
        <Search className="w-5 h-5 text-white/50" />
        <input
          type="text"
          placeholder="Tìm kiếm..."
          className="bg-transparent border-none outline-none text-white px-3 w-full placeholder:text-white/50"
        />
      </div>

      <div className="flex items-center gap-6">
        <button className="glass-button relative p-2 text-white/70 hover:text-white transition-colors rounded-full border border-transparent hover:border-white/20">
          <Bell className="w-6 h-6" />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full shadow-[0_0_5px_rgba(239,68,68,0.8)]" />
        </button>
        
        <div className="flex items-center gap-3 pl-6 border-l border-white/10">
          <div className="flex flex-col text-right">
            <span className="text-sm font-semibold text-white">Phụ huynh</span>
            <span className="text-xs text-white/60">Quản trị viên</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center shadow-lg border border-white/20 cursor-pointer hover:scale-105 transition-transform">
            <User className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>
    </motion.header>
  );
}
