'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';
import { GAME_RULES } from '@/types/game';
import { triggerConfetti } from '@/components/effects/ConfettiEffect';
import { Howl } from 'howler';

const playSound = (soundPath: string) => {
  try {
    const sound = new Howl({
      src: [soundPath],
      volume: 0.6,
      onloaderror: () => {
        // Silently fail if sound file doesn't exist
      },
    });
    sound.play();
  } catch (error) {
    // Silently fail
  }
};

export default function EndGameModal() {
  const {
    showEndGame,
    currentTeam,
    score,
    currentWordIndex,
    timeLeft,
    closeEndGame,
    resetGame,
    gameHistory,
    currentRound,
  } = useGameStore();

  // Trigger confetti và sound khi modal hiển thị
  useEffect(() => {
    if (showEndGame) {
      // Phát âm thanh khi hoàn thành game
      playSound('/sounds/game-complete.mp3');
      
      // Vòng 2: hiệu ứng lớn hơn
      if (currentRound === 2) {
        triggerConfetti('fireworks');
      } else {
        triggerConfetti('birthday');
      }
    }
  }, [showEndGame, currentRound]);

  if (!showEndGame) return null;

  // Get final score and time from history (includes time bonus)
  const latestHistory = gameHistory[0];
  const finalScore = latestHistory?.score || score;
  const timeCompleted = latestHistory?.timeCompleted || (GAME_RULES.maxTime - timeLeft);
  const minutes = Math.floor(timeCompleted / 60);
  const seconds = timeCompleted % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  // wordsGuessed = score (number of correctly guessed words)
  const wordsGuessed = latestHistory?.wordsGuessed || score;

  return (
    <AnimatePresence>
      {showEndGame && (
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
            className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-2xl p-8 max-w-2xl w-full shadow-2xl border-2 border-white/20"
          >
            <h2 className="text-4xl font-bold text-white text-center mb-8">
              🎉 KẾT THÚC TRÒ CHƠI 🎉
            </h2>

            <div className="space-y-6 mb-8">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border-2 border-white/20">
                <p className="text-xl text-white/80 mb-2">Đội chơi:</p>
                <p className="text-3xl font-bold text-yellow-400">
                  {currentTeam}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border-2 border-white/20">
                  <p className="text-lg text-white/80 mb-2">Điểm số:</p>
                  <p className="text-4xl font-bold text-green-400">{finalScore}</p>
                </div>

                <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border-2 border-white/20">
                  <p className="text-lg text-white/80 mb-2">Từ đã đoán:</p>
                  <p className="text-4xl font-bold text-blue-400">
                    {wordsGuessed}
                  </p>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border-2 border-white/20">
                <p className="text-lg text-white/80 mb-2">Thời gian hoàn thành:</p>
                <p className="text-3xl font-bold text-purple-400">
                  {formattedTime}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  closeEndGame();
                  resetGame();
                }}
                className="flex-1 px-6 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all duration-300 hover:scale-105"
              >
                Quay về trang chủ
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
