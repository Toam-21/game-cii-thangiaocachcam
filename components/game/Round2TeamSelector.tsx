'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';

export default function Round2TeamSelector() {
  const { 
    showRound2TeamModal, 
    currentSet, 
    round2Queue,
    currentRound2Team,
    gameHistory,
    startRound2,
    closeRound2TeamModal 
  } = useGameStore();
  const [selectedTeam, setSelectedTeam] = useState('');

  // Lấy danh sách đội đã chơi
  const playedTeams = gameHistory
    .filter(h => h.round === 2)
    .map(h => h.teamName);

  const availableTeams = round2Queue.filter(team => !playedTeams.includes(team));

  useEffect(() => {
    if (showRound2TeamModal) {
      if (availableTeams.length > 0) {
        // Chỉ set giá trị mặc định khi modal mở lần đầu (selectedTeam rỗng)
        // Hoặc nếu selectedTeam không còn trong availableTeams
        if (!selectedTeam || !availableTeams.includes(selectedTeam)) {
          setSelectedTeam(availableTeams[0]);
        }
      }
    } else {
      // Reset khi đóng modal
      setSelectedTeam('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showRound2TeamModal]);

  const handleStart = () => {
    if (selectedTeam) {
      startRound2(selectedTeam);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleStart();
    } else if (e.key === 'Escape') {
      closeRound2TeamModal();
    }
  };

  return (
    <AnimatePresence>
      {showRound2TeamModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={closeRound2TeamModal}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-2xl p-8 max-w-md w-full shadow-2xl border-2 border-white/20"
          >
            <h2 className="text-3xl font-bold text-white text-center mb-6">
              CHỌN ĐỘI CHƠI VÒNG 2
            </h2>

            {currentSet && (
              <div className="text-center mb-6">
                <p className="text-white/80 mb-2">Bộ từ khóa:</p>
                <p className="text-2xl font-semibold text-white">
                  {currentSet.icon} {currentSet.name}
                </p>
              </div>
            )}

            {availableTeams.length === 0 ? (
              <div className="bg-yellow-500/20 backdrop-blur-md rounded-xl p-6 border-2 border-yellow-400 mb-6">
                <p className="text-yellow-400 text-center font-semibold">
                  Tất cả đội đã chơi xong vòng 2!
                </p>
              </div>
            ) : (
              <div className="mb-6">
                <label className="block text-white/80 mb-3 text-lg font-semibold">
                  Chọn đội chơi:
                </label>
                <select
                  value={selectedTeam}
                  onChange={(e) => {
                    const newValue = e.target.value;
                    setSelectedTeam(newValue);
                  }}
                  onKeyDown={handleKeyPress}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border-2 border-white/30 text-white focus:outline-none focus:border-white/50 focus:bg-white/20 text-lg appearance-none cursor-pointer"
                  autoFocus
                >
                  {availableTeams.map((team) => (
                    <option 
                      key={team} 
                      value={team}
                      className="bg-purple-900 text-white"
                    >
                      Đội {team}
                    </option>
                  ))}
                </select>

              </div>
            )}

            <div className="flex gap-4">
              <button
                onClick={closeRound2TeamModal}
                className="flex-1 px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105"
              >
                HỦY
              </button>
              <button
                onClick={handleStart}
                disabled={!selectedTeam || availableTeams.length === 0}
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

