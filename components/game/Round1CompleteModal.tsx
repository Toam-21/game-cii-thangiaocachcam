'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';
import { triggerConfetti } from '@/components/effects/ConfettiEffect';

export default function Round1CompleteModal() {
  const {
    showRound1CompleteModal,
    top3Round1,
    gameHistory,
    completeRound1,
    closeRound1CompleteModal,
  } = useGameStore();
  
  // Luôn tính top 3 từ gameHistory (Dashboard) - không dùng top3Round1
  const round1History = gameHistory.filter(h => h.round === 1);
  const sortedRound1 = [...round1History].sort((a, b) => {
    if (b.wordsGuessed !== a.wordsGuessed) {
      return b.wordsGuessed - a.wordsGuessed;
    }
    return a.timeCompleted - b.timeCompleted;
  });
  const displayTop3 = sortedRound1.slice(0, 3);

  // Trigger confetti khi modal hiển thị với top 3
  useEffect(() => {
    if (showRound1CompleteModal && displayTop3.length >= 3) {
      triggerConfetti('celebration');
    }
  }, [showRound1CompleteModal, displayTop3.length]);

  if (!showRound1CompleteModal) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getRankLabel = (index: number) => {
    if (index === 0) return '🥇 Hạng nhất';
    if (index === 1) return '🥈 Hạng nhì';
    if (index === 2) return '🥉 Hạng 3';
    return `#${index + 1}`;
  };

  return (
    <AnimatePresence>
      {showRound1CompleteModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-2xl p-8 max-w-4xl w-full shadow-2xl border-2 border-white/20"
          >
            <h2 className="text-4xl font-bold text-white text-center mb-8">
              🎯 BẢNG XẾP HẠNG
            </h2>

            {displayTop3.length < 3 ? (
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border-2 border-white/20 text-white text-center">
                <p className="text-xl">Chưa có đủ 3 đội hoàn thành vòng 1</p>
                <p className="text-sm text-white/60 mt-2">Hiện có: {displayTop3.length} đội</p>
              </div>
            ) : (
              <div className="space-y-4 mb-8">
                {displayTop3.map((team, index) => {
                  const isTopThree = index < 3;
                  return (
                  <motion.div
                    key={team.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`
                      bg-white/10 backdrop-blur-md rounded-xl p-6 border-2 transition-all
                      ${index === 0 
                        ? 'ring-4 ring-yellow-400 border-yellow-400 shadow-2xl shadow-yellow-400/50' 
                        : index === 1 
                        ? 'ring-2 ring-gray-300 border-gray-300 shadow-lg shadow-gray-300/30'
                        : index === 2
                        ? 'ring-2 ring-orange-400 border-orange-400 shadow-lg shadow-orange-400/30'
                        : 'border-white/20'
                      }
                    `}
                  >
                    <div className="grid grid-cols-12 gap-4 items-center">
                      <div className="col-span-3 text-center">
                        <div className={`font-bold text-lg ${index === 0 ? 'text-yellow-400' : index === 1 ? 'text-gray-300' : index === 2 ? 'text-orange-400' : 'text-white/70'}`}>
                          {getRankLabel(index)}
                        </div>
                      </div>
                      <div className="col-span-4 text-white font-bold text-lg">
                        Đội {team.teamName}
                      </div>
                      <div className={`col-span-2 text-center font-bold text-lg ${isTopThree ? 'text-yellow-400' : 'text-yellow-300'}`}>
                        {team.wordsGuessed} từ
                      </div>
                      <div className={`col-span-3 text-center font-semibold text-lg ${isTopThree ? 'text-blue-400' : 'text-blue-300'}`}>
                        {formatTime(team.timeCompleted)}
                      </div>
                    </div>
                  </motion.div>
                  );
                })}
              </div>
            )}

            <div className="flex gap-4">
              <button
                onClick={closeRound1CompleteModal}
                className="flex-1 px-6 py-4 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-xl transition-all duration-300 hover:scale-105"
              >
                HỦY
              </button>
              <button
                onClick={completeRound1}
                disabled={displayTop3.length < 3}
                className="flex-1 px-6 py-4 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all duration-300 hover:scale-105"
              >
                KẾT THÚC VÒNG 1
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

