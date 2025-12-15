'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';
import { WordSet } from '@/types/game';
import ResetConfirmModal from '@/components/admin/ResetConfirmModal';
import ResetAllDataModal from '@/components/admin/ResetAllDataModal';

export default function WordSetSelector() {
  const { 
    wordSets, 
    selectWordSet, 
    resetWordSet, 
    resetAllData, 
    isAdmin,
    currentRound,
    round1Completed,
    gameHistory,
    showRound1CompleteModal,
    completeRound1,
  } = useGameStore();
  const [resetModal, setResetModal] = useState<{ isOpen: boolean; wordSet: WordSet | null }>({
    isOpen: false,
    wordSet: null,
  });
  const [resetAllModal, setResetAllModal] = useState(false);
  
  // Filter word sets by current round
  const roundWordSets = useMemo(() => {
    return wordSets.filter(set => set.round === currentRound);
  }, [wordSets, currentRound]);
  
  // Check if round 1 has enough teams (at least 3)
  const round1History = useMemo(() => {
    return gameHistory.filter(h => h.round === 1);
  }, [gameHistory]);
  
  const canCompleteRound1 = round1History.length >= 3 && !round1Completed;

  const handleSelectSet = (set: WordSet) => {
    if (set.isActive) {
      selectWordSet(set.id);
    }
  };

  const handleResetClick = (e: React.MouseEvent, set: WordSet) => {
    e.stopPropagation();
    setResetModal({ isOpen: true, wordSet: set });
  };

  const handleConfirmReset = () => {
    if (resetModal.wordSet) {
      resetWordSet(resetModal.wordSet.id);
      setResetModal({ isOpen: false, wordSet: null });
    }
  };

  const handleCancelReset = () => {
    setResetModal({ isOpen: false, wordSet: null });
  };

  const handleResetAllData = () => {
    resetAllData();
    setResetAllModal(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-8 pt-16">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-6xl font-bold text-gray-800 mb-4 drop-shadow-lg">
          🎮 THẦN GIAO CÁCH CẢM
        </h1>
        <p className="text-xl text-gray-600">
          {currentRound === 1 ? 'Vòng 1: Đoán từ khóa' : 'Vòng 2: Đoán thành ngữ tục ngữ'}
        </p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-4 mb-8">
        <button
          onClick={() => {
            if (currentRound !== 1) {
              useGameStore.setState({ currentRound: 1 });
            }
          }}
          className={`px-6 py-3 rounded-xl font-bold transition-all ${
            currentRound === 1
              ? 'bg-blue-600 text-white shadow-lg scale-105'
              : 'bg-white/80 text-gray-700 hover:bg-white shadow-md'
          }`}
        >
          Vòng 1: Từ khóa
        </button>
        <button
          onClick={() => {
            if (round1Completed && currentRound !== 2) {
              useGameStore.setState({ currentRound: 2 });
            }
          }}
          disabled={!round1Completed}
          className={`px-6 py-3 rounded-xl font-bold transition-all ${
            currentRound === 2
              ? 'bg-orange-500 text-white shadow-lg scale-105'
              : round1Completed
              ? 'bg-white/80 text-gray-700 hover:bg-white shadow-md'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-50'
          }`}
        >
          Vòng 2: Thành ngữ
        </button>
      </div>

      {/* Nút Kết thúc Vòng 1 - Cố định chiều cao */}
      <div className="mb-6 h-[64px] flex items-center justify-center">
        {currentRound === 1 && canCompleteRound1 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <button
              onClick={() => useGameStore.setState({ showRound1CompleteModal: true })}
              className="px-8 py-4 bg-yellow-600 hover:bg-yellow-700 text-white font-bold rounded-xl shadow-lg transition-all duration-300 hover:scale-105 flex items-center gap-2"
            >
              <span>🏁</span>
              <span>Kết thúc Vòng 1</span>
            </button>
          </motion.div>
        ) : null}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl mb-8">
        {roundWordSets.map((set, index) => (
          <motion.div
            key={set.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => handleSelectSet(set)}
            className={`
              relative p-6 rounded-2xl cursor-pointer transition-all duration-300
              ${set.isActive
                ? 'bg-white/90 backdrop-blur-md hover:bg-white hover:scale-105 shadow-xl border-2 border-blue-200'
                : 'bg-gray-200/80 backdrop-blur-md opacity-60 cursor-not-allowed border-2 border-gray-300'
              }
            `}
          >
            {isAdmin && (
              <button
                onClick={(e) => handleResetClick(e, set)}
                className="absolute top-2 right-2 p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm transition-all z-10"
                title="Reset bộ từ này"
              >
                🔄
              </button>
            )}
            <div className="text-5xl mb-4 text-center">{set.icon}</div>
            <h2 className={`text-2xl font-bold text-center mb-2 ${
              set.isActive ? 'text-gray-800' : 'text-gray-500'
            }`}>
              {set.name}
            </h2>
            <div className="text-center mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-500 text-white">
                {set.category === 'keyword' ? 'Từ khóa' : 'Thành ngữ'}
              </span>
            </div>
            {!set.isActive && (() => {
              // Tìm đội đã chơi bộ từ này
              const playedHistory = gameHistory.find(h => h.wordSetId === set.id);
              return playedHistory ? (
                <div className="text-center">
                  <p className="text-sm text-gray-600 font-semibold">
                    Đội &quot;{playedHistory.teamName}&quot; Đã chơi
                  </p>
                </div>
              ) : null;
            })()}
          </motion.div>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center gap-4">
        <div className="flex gap-4">
          <button
            onClick={() => useGameStore.getState().toggleAdmin()}
            className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white text-sm rounded-lg transition-all shadow-md"
          >
            {isAdmin ? '👤 Thoát Admin' : '🔐 Vào Admin'}
          </button>
          <button
            onClick={() => useGameStore.getState().logout()}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm rounded-lg transition-all shadow-md"
          >
            🚪 Đăng xuất
          </button>
        </div>

        {isAdmin && (
          <button
            onClick={() => setResetAllModal(true)}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-lg transition-all duration-300 hover:scale-105 flex items-center gap-2"
          >
            <span>🔄</span>
            <span>Chơi lại game mới</span>
          </button>
        )}
      </div>

      <ResetConfirmModal
        isOpen={resetModal.isOpen}
        wordSetName={resetModal.wordSet?.name || ''}
        onConfirm={handleConfirmReset}
        onCancel={handleCancelReset}
      />

      <ResetAllDataModal
        isOpen={resetAllModal}
        onConfirm={handleResetAllData}
        onCancel={() => setResetAllModal(false)}
      />
    </div>
  );
}
