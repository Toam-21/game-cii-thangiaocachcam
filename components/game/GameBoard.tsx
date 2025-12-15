'use client';

import { motion } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';
import Timer from './Timer';
import WordDisplay from './WordDisplay';
import ControlButtons from './ControlButtons';
import { GAME_RULES } from '@/types/game';

export default function GameBoard() {
  const { 
    currentTeam, 
    currentWordIndex, 
    score, 
    currentSet, 
    isPlaying,
    isReplayingSkipped,
    skippedWords,
    skippedWordIndex 
  } = useGameStore();

  if (!isPlaying || !currentSet) return null;

  // wordsGuessed is the score (number of correctly guessed words)
  const wordsGuessed = score;
  
  // Calculate current position display
  const currentPosition = isReplayingSkipped
    ? `${skippedWordIndex + 1}/${skippedWords.length}`
    : `${currentWordIndex + 1}/${currentSet.words.length}`;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Đội: <span className="text-yellow-600">{currentTeam}</span>
            </h2>
          </div>
          <Timer />
        </div>

        {/* Word Display */}
        <div className="mb-8">
          <WordDisplay />
        </div>

        {/* Progress and Score */}
        <div className="bg-white/90 backdrop-blur-md rounded-xl p-6 mb-8 border-2 border-blue-200 shadow-lg">
          <div className="flex justify-between items-center text-gray-800 text-xl">
            <div>
              <span className="font-semibold">Từ đã đoán: </span>
              <span className="text-yellow-600 font-bold">
                {wordsGuessed}
              </span>
            </div>
            <div>
              <span className="font-semibold">Từ hiện tại: </span>
              <span className="text-blue-600 font-bold">
                {currentPosition}
              </span>
            </div>
          </div>
        </div>

        {/* Control Buttons */}
        <ControlButtons />
      </motion.div>
    </div>
  );
}
