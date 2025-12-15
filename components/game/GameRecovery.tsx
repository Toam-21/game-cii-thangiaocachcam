'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';
import { loadGameState } from '@/store/persistStorage';

export default function GameRecovery() {
  const { isPlaying, currentTeam, currentSet, startGame, resetGame } = useGameStore();
  const [showRecovery, setShowRecovery] = useState(false);
  const [recoveredState, setRecoveredState] = useState<any>(null);

  useEffect(() => {
    // Check for recovered game state on mount
    if (!isPlaying) {
      const saved = loadGameState();
      if (saved && saved.isPlaying && saved.currentSet) {
        setRecoveredState(saved);
        setShowRecovery(true);
      }
    }
  }, [isPlaying]);

  const handleResume = () => {
    if (recoveredState) {
      // Restore game state
      useGameStore.setState({
        currentSet: recoveredState.currentSet,
        currentTeam: recoveredState.currentTeam,
        currentWordIndex: recoveredState.currentWordIndex,
        score: recoveredState.score,
        timeLeft: recoveredState.timeLeft,
        startTime: recoveredState.startTime,
        skippedWords: recoveredState.skippedWords,
        skippedWordIndex: recoveredState.skippedWordIndex,
        isReplayingSkipped: recoveredState.isReplayingSkipped,
        isPlaying: recoveredState.timeLeft > 0,
      });
      setShowRecovery(false);
    }
  };

  const handleDismiss = () => {
    setShowRecovery(false);
    setRecoveredState(null);
  };

  if (!showRecovery || !recoveredState) return null;

  return (
    <AnimatePresence>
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
          className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-2xl p-8 max-w-md w-full shadow-2xl border-2 border-white/20"
        >
          <h2 className="text-2xl font-bold text-white text-center mb-4">
            🔄 Phát hiện game đang chơi dở
          </h2>
          
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 mb-6 border-2 border-white/20">
            <p className="text-white/80 mb-2">Đội chơi:</p>
            <p className="text-xl font-bold text-yellow-400">{recoveredState.currentTeam}</p>
            
            <p className="text-white/80 mb-2 mt-4">Bộ từ khóa:</p>
            <p className="text-lg font-semibold text-white">
              {recoveredState.currentSet?.icon} {recoveredState.currentSet?.name}
            </p>
            
            <p className="text-white/80 mb-2 mt-4">Tiến độ:</p>
            <p className="text-lg font-semibold text-green-400">
              Điểm: {recoveredState.score} | Thời gian còn: {Math.floor(recoveredState.timeLeft / 60)}:{(recoveredState.timeLeft % 60).toString().padStart(2, '0')}
            </p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleDismiss}
              className="flex-1 px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-xl transition-all duration-300"
            >
              Bỏ qua
            </button>
            <button
              onClick={handleResume}
              className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-all duration-300"
            >
              Tiếp tục chơi
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

