'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const { 
    backgroundMusicEnabled, 
    gameMusicEnabled,
    setBackgroundMusicEnabled,
    setGameMusicEnabled,
  } = useGameStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 rounded-2xl shadow-2xl max-w-md w-full border-2 border-white/20">
              {/* Header */}
              <div className="p-6 border-b border-white/20 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                  <span>⚙️</span>
                  <span>Cài đặt</span>
                </h2>
                <button
                  onClick={onClose}
                  className="text-white/70 hover:text-white text-2xl font-bold w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 transition-all"
                >
                  ×
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Background Music Toggle */}
                <div className="flex items-center justify-between p-4 bg-white/10 rounded-xl">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-1">
                      🎵 Nhạc nền
                    </h3>
                    <p className="text-sm text-white/70">
                      Phát nhạc nền khi không chơi game
                    </p>
                  </div>
                  <button
                    onClick={() => setBackgroundMusicEnabled(!backgroundMusicEnabled)}
                    className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${
                      backgroundMusicEnabled ? 'bg-green-500' : 'bg-gray-600'
                    }`}
                  >
                    <motion.div
                      animate={{
                        x: backgroundMusicEnabled ? 24 : 4,
                      }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-lg"
                    />
                  </button>
                </div>

                {/* Game Music Toggle */}
                <div className="flex items-center justify-between p-4 bg-white/10 rounded-xl">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-1">
                      🎮 Nhạc khi chơi
                    </h3>
                    <p className="text-sm text-white/70">
                      Phát nhạc khi đang chơi game
                    </p>
                  </div>
                  <button
                    onClick={() => setGameMusicEnabled(!gameMusicEnabled)}
                    className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${
                      gameMusicEnabled ? 'bg-green-500' : 'bg-gray-600'
                    }`}
                  >
                    <motion.div
                      animate={{
                        x: gameMusicEnabled ? 24 : 4,
                      }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-lg"
                    />
                  </button>
                </div>

                {/* Info */}
                <div className="p-4 bg-blue-500/20 rounded-xl border border-blue-400/30">
                  <p className="text-sm text-white/90">
                    💡 Cài đặt được lưu tự động và áp dụng ngay lập tức
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-white/20 flex justify-end">
                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all duration-300 hover:scale-105"
                >
                  Đóng
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

