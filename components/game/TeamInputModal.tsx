'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';

export default function TeamInputModal() {
  const { showTeamModal, currentSet, setTeamName, startGame, closeTeamModal, gameHistory } =
    useGameStore();
  const [teamName, setLocalTeamName] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (showTeamModal) {
      setLocalTeamName('');
      setError('');
    }
  }, [showTeamModal]);

  const checkTeamNameExists = (name: string): boolean => {
    const trimmedName = name.trim().toLowerCase();
    return gameHistory.some(
      (history) => history.teamName.toLowerCase() === trimmedName
    );
  };

  const handleStart = () => {
    const trimmedName = teamName.trim();
    
    if (!trimmedName) {
      setError('Vui lòng nhập tên đội');
      return;
    }

    if (checkTeamNameExists(trimmedName)) {
      setError('Tên đội này đã được sử dụng! Vui lòng chọn tên khác.');
      return;
    }

    setTeamName(trimmedName);
    startGame();
  };

  const handleTeamNameChange = (value: string) => {
    setLocalTeamName(value);
    setError(''); // Clear error when user types
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleStart();
    } else if (e.key === 'Escape') {
      closeTeamModal();
    }
  };

  return (
    <AnimatePresence>
      {showTeamModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={closeTeamModal}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-2xl p-8 max-w-md w-full shadow-2xl border-2 border-white/20"
          >
            <h2 className="text-3xl font-bold text-white text-center mb-6">
              ĐỘI CHƠI CỦA BẠN LÀ GÌ?
            </h2>

            {currentSet && (
              <div className="text-center mb-6">
                <p className="text-white/80 mb-2">Bộ từ khóa:</p>
                <p className="text-2xl font-semibold text-white">
                  {currentSet.icon} {currentSet.name}
                </p>
              </div>
            )}

            <div className="mb-6">
              <input
                type="text"
                value={teamName}
                onChange={(e) => handleTeamNameChange(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Nhập tên đội..."
                className={`w-full px-4 py-3 rounded-xl bg-white/10 border-2 text-white placeholder-gray-400 focus:outline-none focus:bg-white/20 text-lg ${
                  error
                    ? 'border-red-400 focus:border-red-500'
                    : 'border-white/30 focus:border-white/50'
                }`}
                autoFocus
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

            <div className="flex gap-4">
              <button
                onClick={closeTeamModal}
                className="flex-1 px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105"
              >
                HỦY
              </button>
              <button
                onClick={handleStart}
                disabled={!teamName.trim() || !!error}
                className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105"
              >
                BẮT ĐẦU
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
