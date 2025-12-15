'use client';

import { motion } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';

export default function WordDisplay() {
  const { currentSet, currentWordIndex, isPlaying, isReplayingSkipped, skippedWords, skippedWordIndex } = useGameStore();

  if (!currentSet || !isPlaying) return null;

  // Get the actual word index (from skippedWords array in replay mode)
  const actualWordIndex = isReplayingSkipped
    ? skippedWords[skippedWordIndex]
    : currentWordIndex;
  
  const currentWord = currentSet.words[actualWordIndex] || '';

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      key={currentWordIndex}
      className="text-center"
    >
      <div className="mb-6">
        <h3 className="text-2xl text-gray-700 mb-4 font-bold">🎯 TỪ KHÓA 🎯</h3>
        {isReplayingSkipped && (
          <div className="mt-2 px-4 py-2 bg-yellow-200 border border-yellow-400 rounded-lg">
            <p className="text-yellow-800 font-semibold text-sm">
              🔄 Đang đoán lại các từ đã bỏ qua ({skippedWordIndex + 1}/{skippedWords.length})
            </p>
          </div>
        )}
      </div>
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white/95 backdrop-blur-md rounded-2xl p-12 border-2 border-blue-300 shadow-2xl"
      >
        <p className="text-6xl font-bold text-gray-800 drop-shadow-lg">
          {currentWord.toUpperCase()}
        </p>
      </motion.div>
    </motion.div>
  );
}
