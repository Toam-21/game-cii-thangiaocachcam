'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';

const ADMIN_PASSWORD = '1n4WCCHg5yDZaRfaum3S';

export default function LoginModal() {
  const { isAuthenticated, login } = useGameStore();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!password.trim()) {
      setError('Vui lòng nhập mật khẩu');
      return;
    }

    setIsLoading(true);

    // Simulate loading (for better UX)
    await new Promise(resolve => setTimeout(resolve, 300));

    if (password === ADMIN_PASSWORD) {
      login();
      setPassword('');
      setError('');
    } else {
      setError('Mật khẩu không đúng!');
      setPassword('');
    }

    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleLogin(e);
    }
  };

  if (isAuthenticated) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-2xl p-8 max-w-md w-full shadow-2xl border-2 border-white/20"
        >
          <div className="text-center mb-8">
            {/* Logo công ty và icon PS5 */}
            <div className="mb-6 flex justify-center items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="/Logo.png" 
                alt="Logo công ty" 
                className="object-contain"
                style={{ height: '80px', width: 'auto', maxWidth: '118px' }}
              />
            </div>
            
            {/* Tiêu đề chia 2 dòng */}
            <h1 className="text-3xl font-bold text-white mb-2">
              <div className="leading-tight">
                <div>THẦN GIAO CÁCH CẢM</div>
              </div>
            </h1>
            <p className="text-white/80 text-lg mt-4">
              Vui lòng đăng nhập để chơi game
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-white/80 text-sm font-semibold mb-2">
                Mật khẩu Admin
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                onKeyDown={handleKeyPress}
                placeholder="Nhập mật khẩu..."
                className="w-full px-4 py-3 rounded-xl bg-white/10 border-2 border-white/30 text-white placeholder-gray-400 focus:outline-none focus:border-white/50 focus:bg-white/20 text-lg"
                autoFocus
                disabled={isLoading}
              />
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-sm mt-2 flex items-center gap-2"
                >
                  <span>⚠️</span>
                  <span>{error}</span>
                </motion.p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading || !password.trim()}
              className="w-full px-6 py-4 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all duration-300 hover:scale-105 text-lg"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="animate-spin">⏳</span>
                  <span>Đang xác thực...</span>
                </span>
              ) : (
                'Đăng nhập'
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-white/50 text-xs">
              Nhập mật khẩu admin để truy cập game
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

