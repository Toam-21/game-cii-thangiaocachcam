'use client';

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';
import { GameHistory } from '@/types/game';

interface DashboardProps {
  showDashboard: boolean;
  setShowDashboard: (show: boolean) => void;
}

export default function Dashboard({ showDashboard, setShowDashboard }: DashboardProps) {
  const { 
    gameHistory, 
    updateScore, 
    isAdmin,
    currentRound,
    round1Completed,
    top3Round1,
    round2Queue,
    currentRound2Team,
    startRound2,
  } = useGameStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<number>(0);
  const [dashboardTab, setDashboardTab] = useState<'round1' | 'round2'>('round1');

  // Filter history by round
  const round1History = useMemo(() => {
    return gameHistory.filter(h => h.round === 1);
  }, [gameHistory]);
  
  const round2History = useMemo(() => {
    return gameHistory.filter(h => h.round === 2);
  }, [gameHistory]);

  // Sort by wordsGuessed (descending - most words first), then by time (ascending - less time is better)
  const sortedRound1History = useMemo(() => {
    return [...round1History].sort((a, b) => {
      if (b.wordsGuessed !== a.wordsGuessed) {
        return b.wordsGuessed - a.wordsGuessed;
      }
      return a.timeCompleted - b.timeCompleted;
    });
  }, [round1History]);

  const sortedRound2History = useMemo(() => {
    return [...round2History].sort((a, b) => {
      if (b.wordsGuessed !== a.wordsGuessed) {
        return b.wordsGuessed - a.wordsGuessed;
      }
      return a.timeCompleted - b.timeCompleted;
    });
  }, [round2History]);

  const handleEdit = (history: GameHistory) => {
    setEditingId(history.id);
    setEditValue(history.score);
  };

  const handleSave = (id: string) => {
    updateScore(id, editValue);
    setEditingId(null);
  };

  const handleCancel = () => {
    setEditingId(null);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getRankLabel = (index: number) => {
    if (index === 0) return '🥇 Hạng nhất';
    if (index === 1) return '🥈 Hạng nhì';
    if (index === 2) return '🥉 Hạng ba';
    return `#${index + 1}`;
  };

  // Tự động chuyển tab vòng 2 khi được mở tự động
  useEffect(() => {
    const handleShowDashboard = () => {
      setDashboardTab('round2'); // Mở tab vòng 2
    };
    
    window.addEventListener('show-dashboard', handleShowDashboard);
    
    return () => {
      window.removeEventListener('show-dashboard', handleShowDashboard);
    };
  }, []);

  return (
    <AnimatePresence>
        {showDashboard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowDashboard(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-2xl p-8 border-2 border-white/20 shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-4xl font-bold text-white">📊 Xem Kết Quả</h2>
                <button
                  onClick={() => setShowDashboard(false)}
                  className="text-white hover:text-gray-300 text-3xl transition-all hover:scale-110"
                >
                  ✕
                </button>
              </div>

              {/* Tabs */}
              <div className="flex gap-4 mb-6">
                <button
                  onClick={() => setDashboardTab('round1')}
                  className={`px-6 py-3 rounded-xl font-bold transition-all ${
                    dashboardTab === 'round1'
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-white/20 text-white/70 hover:bg-white/30'
                  }`}
                >
                  Vòng 1: Từ khóa
                </button>
                <button
                  onClick={() => setDashboardTab('round2')}
                  disabled={!round1Completed}
                  className={`px-6 py-3 rounded-xl font-bold transition-all ${
                    dashboardTab === 'round2'
                      ? 'bg-blue-600 text-white shadow-lg'
                      : round1Completed
                      ? 'bg-white/20 text-white/70 hover:bg-white/30'
                      : 'bg-gray-600 text-gray-400 cursor-not-allowed opacity-50'
                  }`}
                >
                  Vòng 2: Thành ngữ
                </button>
              </div>

              {/* Round 1 Content */}
              {dashboardTab === 'round1' && (
                <>
                  {sortedRound1History.length === 0 ? (
                    <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border-2 border-white/20 text-white text-center">
                      <p className="text-xl">Chưa có kết quả vòng 1</p>
                    </div>
                  ) : (
                    <>
                      {/* Top 3 Round 1 Podium */}
                      {sortedRound1History.length >= 3 && (
                        <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 backdrop-blur-md rounded-xl p-8 border-2 border-yellow-400 mb-6">
                          <h3 className="text-3xl font-bold text-yellow-400 mb-6 text-center">
                            🏆 Top 3 Vòng 1
                          </h3>
                          {/* Podium Style: Hạng nhì (trái) - Hạng nhất (giữa) - Hạng ba (phải) */}
                          <div className="flex items-end justify-center gap-4 max-w-2xl mx-auto">
                            {/* Hạng nhì - Bên trái */}
                            {sortedRound1History[1] && (
                              <div className="flex-1 flex flex-col items-center">
                                {/* Tên đội bên ngoài */}
                                <div className="mb-3 text-center">
                                  <div className="text-white font-bold text-lg">Đội {sortedRound1History[1].teamName}</div>
                                </div>
                                {/* Bục - Thấp hơn hạng nhất */}
                                <div className="w-full bg-gradient-to-t from-gray-300 to-gray-400 rounded-t-xl p-6 text-center h-[200px] flex flex-col justify-end">
                                  <div className="text-4xl mb-2">🥈</div>
                                  <div className="text-white font-bold text-xl mb-1">Hạng nhì</div>
                                  <div className="text-yellow-300 font-semibold text-base mt-1">{sortedRound1History[1].wordsGuessed} từ</div>
                                </div>
                              </div>
                            )}
                            
                            {/* Hạng nhất - Ở giữa - Cao nhất */}
                            {sortedRound1History[0] && (
                              <div className="flex-1 flex flex-col items-center">
                                {/* Tên đội bên ngoài */}
                                <div className="mb-3 text-center">
                                  <div className="text-white font-bold text-lg">Đội {sortedRound1History[0].teamName}</div>
                                </div>
                                {/* Bục - Cao nhất */}
                                <div className="w-full bg-gradient-to-t from-yellow-400 to-yellow-500 rounded-t-xl p-6 text-center h-[300px] flex flex-col justify-end shadow-2xl ring-4 ring-yellow-300">
                                  <div className="text-4xl mb-2">🥇</div>
                                  <div className="text-white font-bold text-xl mb-1">Hạng nhất</div>
                                  <div className="text-yellow-100 font-semibold text-base mt-1">{sortedRound1History[0].wordsGuessed} từ</div>
                                </div>
                              </div>
                            )}
                            
                            {/* Hạng ba - Bên phải - Thấp hơn hạng nhất */}
                            {sortedRound1History[2] && (
                              <div className="flex-1 flex flex-col items-center">
                                {/* Tên đội bên ngoài */}
                                <div className="mb-3 text-center">
                                  <div className="text-white font-bold text-lg">Đội {sortedRound1History[2].teamName}</div>
                                </div>
                                {/* Bục - Thấp hơn hạng nhất */}
                                <div className="w-full bg-gradient-to-t from-orange-400 to-orange-500 rounded-t-xl p-6 text-center h-[150px] flex flex-col justify-end">
                                  <div className="text-4xl mb-2">🥉</div>
                                  <div className="text-white font-bold text-xl mb-1">Hạng ba</div>
                                  <div className="text-orange-200 font-semibold text-base mt-1">{sortedRound1History[2].wordsGuessed} từ</div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Bảng chi tiết Vòng 1 */}
                      <div className="space-y-4">
                        {/* Header */}
                        <div className="grid grid-cols-12 gap-4 text-base font-bold text-white/90 mb-4 pb-4 border-b-2 border-white/30">
                          <div className="col-span-2 text-center">Thứ hạng</div>
                          <div className="col-span-3 text-center">Đội chơi</div>
                          <div className="col-span-2 text-center">Từ đoán</div>
                          <div className="col-span-2 text-center">Thời gian</div>
                          <div className="col-span-2 text-center">Bộ từ khóa</div>
                          {isAdmin && <div className="col-span-1 text-center">Sửa</div>}
                        </div>

                      {/* Rows */}
                      {sortedRound1History.map((history, index) => {
                    const isTopThree = index < 3;
                    return (
                      <motion.div
                        key={history.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className={`
                          bg-white/10 backdrop-blur-md rounded-xl p-5 border-2 transition-all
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
                        {editingId === history.id ? (
                          <div className="flex items-center gap-3">
                            <input
                              type="number"
                              value={editValue}
                              onChange={(e) => setEditValue(Number(e.target.value))}
                              className="flex-1 px-4 py-3 bg-white/20 border-2 border-white/30 rounded-lg text-white focus:outline-none focus:border-white/50 text-base"
                              autoFocus
                            />
                            <button
                              onClick={() => handleSave(history.id)}
                              className="px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg text-base transition-all font-semibold"
                            >
                              Lưu
                            </button>
                            <button
                              onClick={handleCancel}
                              className="px-4 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg text-base transition-all font-semibold"
                            >
                              Hủy
                            </button>
                          </div>
                        ) : (
                          <>
                            <div className="grid grid-cols-12 gap-4 items-center">
                              <div className="col-span-2 text-center">
                                <div className={`font-bold text-lg ${index === 0 ? 'text-yellow-400' : index === 1 ? 'text-gray-300' : index === 2 ? 'text-orange-400' : 'text-white/70'}`}>
                                  {getRankLabel(index)}
                                </div>
                              </div>
                              <div className="col-span-3 text-white font-bold text-lg">
                                Đội {history.teamName}
                              </div>
                              <div className={`col-span-2 text-center font-bold text-lg ${isTopThree ? 'text-yellow-400' : 'text-yellow-300'}`}>
                                {history.wordsGuessed} từ
                              </div>
                              <div className={`col-span-2 text-center font-semibold text-lg ${isTopThree ? 'text-blue-400' : 'text-blue-300'}`}>
                                {formatTime(history.timeCompleted)}
                              </div>
                              <div className="col-span-2 text-center text-white/80 text-base">
                                {history.wordSetName}
                              </div>
                              {isAdmin && (
                                <div className="col-span-1 text-center">
                                  <button
                                    onClick={() => handleEdit(history)}
                                    className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-all font-semibold"
                                  >
                                    Sửa
                                  </button>
                                </div>
                              )}
                            </div>
                            <div className="text-xs text-white/50 mt-3 pt-3 border-t border-white/10">
                              {new Date(history.completedAt).toLocaleString('vi-VN', {
                                day: '2-digit',
                                month: '2-digit',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </div>
                          </>
                        )}
                      </motion.div>
                    );
                  })}
                      </div>
                    </>
                  )}
                </>
              )}

              {/* Round 2 Content */}
              {dashboardTab === 'round2' && (
                <>
                  {!round1Completed ? (
                    <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border-2 border-white/20 text-white text-center">
                      <p className="text-xl">Vòng 1 chưa hoàn thành</p>
                    </div>
                  ) : (
                    <>
                      {/* Top 3 Round 2 Podium */}
                      {sortedRound2History.length >= 3 && (
                        <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 backdrop-blur-md rounded-xl p-8 border-2 border-yellow-400 mb-6">
                          <h3 className="text-3xl font-bold text-yellow-400 mb-6 text-center">
                            🏆 Top 3 Vòng 2
                          </h3>
                          {/* Podium Style: Hạng nhì (trái) - Hạng nhất (giữa, cao) - Hạng ba (phải) */}
                          <div className="flex items-end justify-center gap-4 max-w-2xl mx-auto">
                            {/* Hạng nhì - Bên trái */}
                            {sortedRound2History[1] && (
                              <div className="flex-1 flex flex-col items-center">
                                {/* Tên đội bên ngoài */}
                                <div className="mb-3 text-center">
                                  <div className="text-white font-bold text-lg">Đội {sortedRound2History[1].teamName}</div>
                                </div>
                                {/* Bục - Thấp hơn hạng nhất */}
                                <div className="w-full bg-gradient-to-t from-gray-300 to-gray-400 rounded-t-xl p-6 text-center h-[200px] flex flex-col justify-end">
                                  <div className="text-4xl mb-2">🥈</div>
                                  <div className="text-white font-bold text-xl mb-1">Hạng nhì</div>
                                  <div className="text-yellow-300 font-semibold text-base mt-1">{sortedRound2History[1].wordsGuessed} từ</div>
                                </div>
                              </div>
                            )}
                            
                            {/* Hạng nhất - Ở giữa - Cao nhất */}
                            {sortedRound2History[0] && (
                              <div className="flex-1 flex flex-col items-center">
                                {/* Tên đội bên ngoài */}
                                <div className="mb-3 text-center">
                                  <div className="text-white font-bold text-lg">Đội {sortedRound2History[0].teamName}</div>
                                </div>
                                {/* Bục - Cao nhất */}
                                <div className="w-full bg-gradient-to-t from-yellow-400 to-yellow-500 rounded-t-xl p-6 text-center h-[300px] flex flex-col justify-end shadow-2xl ring-4 ring-yellow-300">
                                  <div className="text-4xl mb-2">🥇</div>
                                  <div className="text-white font-bold text-xl mb-1">Hạng nhất</div>
                                  <div className="text-yellow-100 font-semibold text-base mt-1">{sortedRound2History[0].wordsGuessed} từ</div>
                                </div>
                              </div>
                            )}
                            
                            {/* Hạng ba - Bên phải - Thấp hơn hạng nhất */}
                            {sortedRound2History[2] && (
                              <div className="flex-1 flex flex-col items-center">
                                {/* Tên đội bên ngoài */}
                                <div className="mb-3 text-center">
                                  <div className="text-white font-bold text-lg">Đội {sortedRound2History[2].teamName}</div>
                                </div>
                                {/* Bục - Thấp hơn hạng nhất */}
                                <div className="w-full bg-gradient-to-t from-orange-400 to-orange-500 rounded-t-xl p-6 text-center h-[150px] flex flex-col justify-end">
                                  <div className="text-4xl mb-2">🥉</div>
                                  <div className="text-white font-bold text-xl mb-1">Hạng ba</div>
                                  <div className="text-orange-200 font-semibold text-base mt-1">{sortedRound2History[2].wordsGuessed} từ</div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Bảng chi tiết Vòng 2 */}
                      {sortedRound2History.length === 0 ? (
                        <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border-2 border-white/20 text-white text-center">
                          <p className="text-xl mb-4">Chưa có kết quả vòng 2</p>
                          {isAdmin && round2Queue.length > 0 && (
                            <div className="space-y-2">
                              <p className="text-sm text-white/70">Bắt đầu chơi vòng 2:</p>
                              {round2Queue.map((teamName) => (
                                <button
                                  key={teamName}
                                  onClick={() => {
                                    startRound2(teamName);
                                    setShowDashboard(false);
                                  }}
                                  className="block w-full px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all"
                                >
                                  Đội {teamName}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {/* Header */}
                          <div className="grid grid-cols-12 gap-4 text-base font-bold text-white/90 mb-4 pb-4 border-b-2 border-white/30">
                            <div className="col-span-2 text-center">Thứ hạng</div>
                            <div className="col-span-3 text-center">Đội chơi</div>
                            <div className="col-span-2 text-center">Từ đoán</div>
                            <div className="col-span-2 text-center">Thời gian</div>
                            <div className="col-span-2 text-center">Bộ từ khóa</div>
                            {isAdmin && <div className="col-span-1 text-center">Sửa</div>}
                          </div>

                          {/* Rows */}
                          {sortedRound2History.map((history, index) => {
                            const isTopThree = index < 3;
                            return (
                              <motion.div
                                key={history.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className={`
                                  bg-white/10 backdrop-blur-md rounded-xl p-5 border-2 transition-all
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
                                {editingId === history.id ? (
                                  <div className="flex items-center gap-3">
                                    <input
                                      type="number"
                                      value={editValue}
                                      onChange={(e) => setEditValue(Number(e.target.value))}
                                      className="flex-1 px-4 py-3 bg-white/20 border-2 border-white/30 rounded-lg text-white focus:outline-none focus:border-white/50 text-base"
                                      autoFocus
                                    />
                                    <button
                                      onClick={() => handleSave(history.id)}
                                      className="px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg text-base transition-all font-semibold"
                                    >
                                      Lưu
                                    </button>
                                    <button
                                      onClick={handleCancel}
                                      className="px-4 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg text-base transition-all font-semibold"
                                    >
                                      Hủy
                                    </button>
                                  </div>
                                ) : (
                                  <>
                                    <div className="grid grid-cols-12 gap-4 items-center">
                                      <div className="col-span-2 text-center">
                                        <div className={`font-bold text-lg ${index === 0 ? 'text-yellow-400' : index === 1 ? 'text-gray-300' : index === 2 ? 'text-orange-400' : 'text-white/70'}`}>
                                          {getRankLabel(index)}
                                        </div>
                                      </div>
                                      <div className="col-span-3 text-white font-bold text-lg">
                                        Đội {history.teamName}
                                      </div>
                                      <div className={`col-span-2 text-center font-bold text-lg ${isTopThree ? 'text-yellow-400' : 'text-yellow-300'}`}>
                                        {history.wordsGuessed} từ
                                      </div>
                                      <div className={`col-span-2 text-center font-semibold text-lg ${isTopThree ? 'text-blue-400' : 'text-blue-300'}`}>
                                        {formatTime(history.timeCompleted)}
                                      </div>
                                      <div className="col-span-2 text-center text-white/80 text-base">
                                        {history.wordSetName}
                                      </div>
                                      {isAdmin && (
                                        <div className="col-span-1 text-center">
                                          <button
                                            onClick={() => handleEdit(history)}
                                            className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-all font-semibold"
                                          >
                                            Sửa
                                          </button>
                                        </div>
                                      )}
                                    </div>
                                    <div className="text-xs text-white/50 mt-3 pt-3 border-t border-white/10">
                                      {new Date(history.completedAt).toLocaleString('vi-VN', {
                                        day: '2-digit',
                                        month: '2-digit',
                                        year: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                      })}
                                    </div>
                                  </>
                                )}
                              </motion.div>
                            );
                          })}
                        </div>
                      )}
                    </>
                  )}
                </>
              )}
            </motion.div>
          </motion.div>
        )}
    </AnimatePresence>
  );
}
